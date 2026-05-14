import express from 'express';
import Groq from 'groq-sdk';
import { authenticate } from '../middleware/auth.js';
import Product from '../models/Product.js';
import Order from '../models/Order.js';
import User from '../models/User.js';

const router = express.Router();

// Initialize Groq client lazily
let groq = null;

const getGroqClient = () => {
  if (!groq) {
    groq = new Groq({
      apiKey: process.env.GROQ_API_KEY,
    });
  }
  return groq;
};

// Helper function to get database context
async function getDatabaseContext() {
  try {
    // Get top products
    const topProducts = await Product.find()
      .select('name price category rating reviews stock')
      .sort({ rating: -1 })
      .limit(5)
      .lean();

    // Get bestsellers (products with most reviews)
    const bestsellers = await Product.find()
      .select('name price category reviews rating')
      .sort({ reviews: -1 })
      .limit(5)
      .lean();

    // Get product categories
    const categories = await Product.distinct('category');

    // Get hot products
    const hotProducts = await Product.find({ is_hot: true })
      .select('name price category rating')
      .limit(10)
      .lean();

    // Get average rating
    const stats = await Product.aggregate([
      {
        $group: {
          _id: null,
          avgPrice: { $avg: '$price' },
          avgRating: { $avg: '$rating' },
          totalProducts: { $sum: 1 },
        },
      },
    ]);

    return {
      topProducts,
      bestsellers,
      categories,
      hotProducts,
      stats: stats[0] || { totalProducts: 0 },
    };
  } catch (error) {
    console.error('Error fetching database context:', error);
    return {};
  }
}

// Helper function to build system prompt with database context
async function buildSystemPrompt() {
  const context = await getDatabaseContext();

  const systemPrompt = `You are a helpful AI assistant for an e-commerce store. 
You have access to the following store information:

STORE INVENTORY & STATISTICS:
- Total Products: ${context.stats?.totalProducts || 0}
- Average Price: $${(context.stats?.avgPrice || 0).toFixed(2)}
- Average Rating: ${(context.stats?.avgRating || 0).toFixed(1)}/5

PRODUCT CATEGORIES AVAILABLE:
${Array.isArray(context.categories) ? context.categories.map(c => `- ${c}`).join('\n') : 'No categories available'}

TOP RATED PRODUCTS:
${
  Array.isArray(context.topProducts)
    ? context.topProducts.map(p => `- ${p.name} ($${p.price}) - Rating: ${p.rating}/5 (${p.reviews} reviews)`).join('\n')
    : 'No products available'
}

BESTSELLERS (Most Popular):
${
  Array.isArray(context.bestsellers)
    ? context.bestsellers.map(p => `- ${p.name} ($${p.price}) - ${p.reviews} reviews, Rating: ${p.rating}/5`).join('\n')
    : 'No bestsellers available'
}

HOT/TRENDING PRODUCTS:
${
  Array.isArray(context.hotProducts)
    ? context.hotProducts.map(p => `- ${p.name} ($${p.price}) - Rating: ${p.rating}/5`).join('\n')
    : 'No trending products'
}

INSTRUCTIONS:
- Help customers find products they're looking for
- Recommend bestsellers and top-rated items
- Answer questions about product availability, pricing, and categories
- Be friendly, professional, and helpful
- If asked about non-existent products, politely explain they're not available
- Encourage customers to browse the shop or cart
- If the question is not related to the store, politely redirect to store-related topics
`;

  return systemPrompt;
}

// POST /api/chatbot/chat - Send message to chatbot
router.post('/chat', authenticate, async (req, res) => {
  try {
    // Only allow customers and sellers (not admin)
    if (req.user.role === 'admin') {
      return res.status(403).json({ message: 'Chatbot not available for admin users' });
    }

    const { message } = req.body;

    if (!message || message.trim() === '') {
      return res.status(400).json({ message: 'Message cannot be empty' });
    }

    // Check for greeting messages
    const greetingPatterns = /^(hey|hi|hello|greetings|howdy|hola|yo|what\'s up|whats up)\b/i;
    if (greetingPatterns.test(message.trim())) {
      const userName = req.user.name || 'there';
      const greetingResponse = `Hello there ${userName}! 👋 How can I help you with your shopping today?`;
      
      return res.json({
        success: true,
        message: greetingResponse,
        user: req.user.id,
      });
    }

    // Build system prompt with current database context
    const systemPrompt = await buildSystemPrompt();

    // Call Groq API
    const completion = await getGroqClient().chat.completions.create({
      model: 'mixtral-8x7b-32768',
      messages: [
        {
          role: 'system',
          content: systemPrompt,
        },
        {
          role: 'user',
          content: message.substring(0, 1000), // Limit message length
        },
      ],
      temperature: 0.7,
      max_tokens: 1024,
    });

    const response = completion.choices[0]?.message?.content || 'Sorry, I could not generate a response.';

    res.json({
      success: true,
      message: response,
      user: req.user.id,
    });
  } catch (error) {
    console.error('Chatbot error:', error);
    
    // Handle rate limiting
    if (error.status === 429) {
      return res.status(429).json({ 
        message: 'Too many requests. Please wait a moment before trying again.' 
      });
    }

    res.status(500).json({ 
      message: 'Chatbot temporarily unavailable. Please try again later.' 
    });
  }
});

// GET /api/chatbot/context - Get store context (for debugging or UI purposes)
router.get('/context', authenticate, async (req, res) => {
  try {
    if (req.user.role === 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const context = await getDatabaseContext();
    res.json({
      success: true,
      context,
    });
  } catch (error) {
    console.error('Error fetching context:', error);
    res.status(500).json({ message: 'Failed to fetch store context' });
  }
});

export default router;
