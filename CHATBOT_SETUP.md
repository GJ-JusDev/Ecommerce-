# AI Chatbot Feature Setup Guide

## Overview
Your e-commerce platform now includes an AI-powered shopping assistant chatbot that uses Groq API for fast responses. The chatbot uses your database as its "mind" to provide information about products, bestsellers, categories, and more.

## Features
✅ **Smart Product Recommendations** - Uses real-time database data to suggest products
✅ **Bestseller Information** - Recommends top-rated and most-reviewed products
✅ **Category Navigation** - Helps users explore different product categories
✅ **Price Information** - Provides accurate pricing from your database
✅ **Ratings & Reviews** - Shows product ratings and review counts
✅ **Role-Based Access** - Only available to customers and sellers (admin excluded)
✅ **Fast Responses** - Uses Groq Mixtral 8x7B model for optimized performance
✅ **Mobile Friendly** - Responsive design works on all devices

## Setup Instructions

### 1. Backend Setup

#### Install Groq Package
```bash
cd backend
npm install
```

The `groq-sdk` package has been added to `package.json`. Run npm install to ensure all dependencies are installed.

#### Configure Environment Variables
Add the Groq API key to your `.env` file:

```env
# Groq API (AI Chatbot)
GROQ_API_KEY=your-groq-api-key-here
```

Get your Groq API key from: https://console.groq.com/keys

⚠️ **SECURITY NOTE**: Never commit your actual API key to Git. Keep it in your `.env` file which should be in `.gitignore`.

#### Start the Backend
```bash
npm run dev
```

The chatbot endpoint will be available at: `http://localhost:5000/api/chatbot/chat`

### 2. Frontend Setup

#### Already Integrated
The ChatBot component has been automatically integrated into your App.jsx. The chatbot will appear as a floating button on all pages (except for admin users).

#### Features Enabled
- Customers can chat with the AI assistant
- Sellers can use the chatbot
- Admin users will NOT see the chatbot (by design)

### 3. API Endpoints

#### POST /api/chatbot/chat
Send a message to the chatbot

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
Content-Type: application/json
```

**Request Body:**
```json
{
  "message": "What are your bestselling products?"
}
```

**Response:**
```json
{
  "success": true,
  "message": "Our bestselling products include...",
  "user": "user_id"
}
```

#### GET /api/chatbot/context
Get store context data (for debugging)

**Headers:**
```
Authorization: Bearer <JWT_TOKEN>
```

**Response:**
```json
{
  "success": true,
  "context": {
    "topProducts": [...],
    "bestsellers": [...],
    "categories": [...],
    "hotProducts": [...],
    "stats": { "totalProducts": 0, "avgPrice": 0, "avgRating": 0 }
  }
}
```

## Usage Examples

### For Customers
1. Login to the platform
2. Look for the floating chat button (💬) in the bottom-right corner
3. Click to open the chatbot
4. Ask questions like:
   - "What are the best-selling products?"
   - "Show me products in the T-shirt category"
   - "What's your highest-rated item?"
   - "I'm looking for a great deal"

### For Sellers
1. Login as a seller
2. Access the chatbot from any page
3. Use it to understand customer preferences and market trends
4. Ask about product performance and bestsellers

### Admin Users
- The chatbot is intentionally hidden for admin users
- Admin dashboard uses different analytics tools

## Chatbot Behavior

### Database Context
The chatbot's system prompt includes:
- **Top 5 Rated Products** - Highest customer ratings
- **Top 5 Bestsellers** - Most reviewed products
- **Available Categories** - All product categories in stock
- **Trending Products** - Products marked as "hot"
- **Store Statistics** - Average price, rating, total products

### Response Generation
- Uses Groq's Mixtral 8x7B model for fast inference
- Generates responses based on real-time database data
- Limits responses to 1024 tokens for fast delivery
- Handles rate limiting gracefully

### Error Handling
- Validates user role (admin blocked)
- Validates message input (non-empty required)
- Graceful fallback messages on API errors
- Comprehensive error logging

## Configuration Details

### Groq API Settings
```javascript
{
  model: 'mixtral-8x7b-32768',
  temperature: 0.7,
  max_tokens: 1024
}
```

### Rate Limiting
- Groq API has request limits based on your plan
- The app handles rate limiting with a 429 response
- Users will see: "Too many requests. Please wait a moment before trying again."

## Files Modified/Created

### Backend
- ✅ `routes/chatbot.js` - Main chatbot route handler
- ✅ `server.js` - Updated with chatbot routes
- ✅ `package.json` - Added groq-sdk dependency
- ✅ `.env` - Added GROQ_API_KEY
- ✅ `.env.example` - Added GROQ_API_KEY placeholder

### Frontend
- ✅ `src/components/ChatBot.jsx` - Chatbot component
- ✅ `src/components/ChatBot.css` - Chatbot styling
- ✅ `src/App.jsx` - Integrated ChatBot component

## Troubleshooting

### Chatbot Not Appearing
**Check:**
1. Are you logged in? (Chatbot requires authentication)
2. Are you an admin? (Chatbot hidden for admins)
3. Is the browser's right side visible? (Floating button is in bottom-right)

### No Response from Chatbot
**Check:**
1. Is `GROQ_API_KEY` set in `.env`?
2. Is the backend server running?
3. Check browser console for error messages
4. Verify database has products (chatbot needs data context)

### Slow Responses
1. Check your internet connection
2. Verify Groq API status: https://status.groq.com
3. Check rate limiting - you might be at your API limit

### Database Context Not Updating
- The chatbot fetches fresh context on each request
- Products must have proper data (name, price, rating, category)
- Ensure database indexes are created (handled by Mongoose automatically)

## Performance Tips

1. **Add Product Data** - More products = better recommendations
2. **Set Ratings** - Update product ratings for better filtering
3. **Categorize Products** - Use proper categories for better context
4. **Mark Bestsellers** - Set `reviews` count to highlight popular items
5. **Set Hot Products** - Mark trending items with `is_hot: true`

## Security Considerations

1. **Authentication Required** - All chatbot endpoints require JWT token
2. **Role-Based Access** - Automatic blocking of admin users
3. **Input Validation** - Message length limited to 1000 characters
4. **API Key Protection** - Keep `.env` file secure and never commit to git
5. **CORS Enabled** - Only your frontend origin can access the API

## Advanced Customization

### Change AI Model
Edit `routes/chatbot.js` line with `model: 'mixtral-8x7b-32768'` to use different Groq models:
- `gemma-7b-it` - Faster, smaller model
- `llama2-70b-4096` - Larger, more capable

### Modify System Prompt
Edit the `buildSystemPrompt()` function in `routes/chatbot.js` to:
- Add custom store information
- Change response style/tone
- Include additional context

### Adjust Response Parameters
Modify these in `chatbot.js`:
- `temperature: 0.7` - Controls response creativity (0-1)
- `max_tokens: 1024` - Limits response length

## Next Steps

1. ✅ Deploy your application
2. ✅ Test the chatbot with sample products
3. ✅ Monitor Groq API usage and costs
4. ✅ Gather user feedback
5. ✅ Fine-tune responses based on real usage

## Support & Resources

- Groq API Docs: https://console.groq.com/docs
- Groq Models: https://console.groq.com/keys
- Monitor Usage: https://console.groq.com

---

**Version:** 1.0.0
**Last Updated:** April 2026
**Status:** Production Ready
