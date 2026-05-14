import mongoose from 'mongoose';
import User from './models/User.js';
import Product from './models/Product.js';
import dotenv from 'dotenv';

dotenv.config();

const createTestData = async () => {
  try {
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/ecommerce');
    console.log('✅ Connected to MongoDB');

    // Create Admin User
    const adminUser = new User({
      name: 'Admin User',
      email: 'admin@example.com',
      password: 'Test123456',
      role: 'admin',
      avatar: null,
      isActive: true,
      phone: null,
    });

    await adminUser.save();
    console.log('✅ Admin user created');
    console.log('   Email: admin@example.com');
    console.log('   Password: Test123456');
    console.log('   Role: admin');

    // Create Seller User
    const sellerUser = new User({
      name: 'Seller User',
      email: 'seller@example.com',
      password: 'Test123456',
      role: 'seller',
      avatar: null,
      isActive: true,
      phone: null,
    });

    await sellerUser.save();
    console.log('\n✅ Seller user created');
    console.log('   Email: seller@example.com');
    console.log('   Password: Test123456');
    console.log('   Role: seller');

    // Create Test Products
    const testProducts = [
      {
        name: 'Classic Cotton T-Shirt',
        description: 'Comfortable and durable 100% cotton t-shirt. Perfect for everyday wear.',
        price: 29.99,
        category: 'T-shirt',
        image_url: 'https://via.placeholder.com/300x300?text=Cotton+T-Shirt',
        stock: 50,
        is_hot: true,
        rating: 4.8,
        reviews: 145,
        seller: sellerUser._id,
        tags: ['cotton', 'casual', 'comfortable'],
      },
      {
        name: 'Premium Polo Shirt',
        description: 'High-quality polo shirt with breathable fabric. Great for casual or semi-formal occasions.',
        price: 49.99,
        category: 'Polo',
        image_url: 'https://via.placeholder.com/300x300?text=Polo+Shirt',
        stock: 35,
        is_hot: true,
        rating: 4.9,
        reviews: 98,
        seller: sellerUser._id,
        tags: ['polo', 'quality', 'breathable'],
      },
      {
        name: 'Casual Long Sleeve Shirt',
        description: 'Versatile long sleeve shirt perfect for layering. Available in multiple colors.',
        price: 39.99,
        category: 'Long Sleeve',
        image_url: 'https://via.placeholder.com/300x300?text=Long+Sleeve',
        stock: 45,
        is_hot: true,
        rating: 4.6,
        reviews: 76,
        seller: sellerUser._id,
        tags: ['long-sleeve', 'layering', 'versatile'],
      },
      {
        name: 'Comfortable Chinos',
        description: 'Well-fitting chino pants suitable for various occasions. Made from quality fabric.',
        price: 59.99,
        category: 'Pants',
        image_url: 'https://via.placeholder.com/300x300?text=Chinos',
        stock: 40,
        is_hot: false,
        rating: 4.7,
        reviews: 112,
        seller: sellerUser._id,
        tags: ['pants', 'chinos', 'comfortable'],
      },
      {
        name: 'Graphic Print T-Shirt',
        description: 'Stylish t-shirt with trendy graphic designs. Perfect for expressing your personality.',
        price: 34.99,
        category: 'T-shirt',
        image_url: 'https://via.placeholder.com/300x300?text=Graphic+Tee',
        stock: 60,
        is_hot: true,
        rating: 4.5,
        reviews: 189,
        seller: sellerUser._id,
        tags: ['graphic', 'trendy', 'style'],
      },
      {
        name: 'Slim Fit Jeans',
        description: 'Modern slim-fit jeans in classic blue. Durable denim with great elasticity.',
        price: 69.99,
        category: 'Pants',
        image_url: 'https://via.placeholder.com/300x300?text=Slim+Jeans',
        stock: 55,
        is_hot: true,
        rating: 4.8,
        reviews: 256,
        seller: sellerUser._id,
        tags: ['jeans', 'slim-fit', 'durable'],
      },
      {
        name: 'Oxford Button-Up Shirt',
        description: 'Classic oxford shirt for formal and semi-formal events. Premium quality fabric.',
        price: 79.99,
        category: 'Long Sleeve',
        image_url: 'https://via.placeholder.com/300x300?text=Oxford+Shirt',
        stock: 30,
        is_hot: false,
        rating: 4.9,
        reviews: 67,
        seller: sellerUser._id,
        tags: ['oxford', 'formal', 'premium'],
      },
      {
        name: 'Basic White T-Shirt',
        description: 'Essential basic white t-shirt. Perfect staple for any wardrobe.',
        price: 24.99,
        category: 'T-shirt',
        image_url: 'https://via.placeholder.com/300x300?text=White+Tee',
        stock: 100,
        is_hot: false,
        rating: 4.4,
        reviews: 203,
        seller: sellerUser._id,
        tags: ['basic', 'white', 'essential'],
      },
      {
        name: 'Striped Polo Shirt',
        description: 'Classic striped polo shirt with excellent quality. Perfect for casual wear.',
        price: 54.99,
        category: 'Polo',
        image_url: 'https://via.placeholder.com/300x300?text=Striped+Polo',
        stock: 42,
        is_hot: true,
        rating: 4.7,
        reviews: 134,
        seller: sellerUser._id,
        tags: ['striped', 'polo', 'casual'],
      },
      {
        name: 'Casual Linen Pants',
        description: 'Lightweight linen pants perfect for warm weather. Comfortable and stylish.',
        price: 64.99,
        category: 'Pants',
        image_url: 'https://via.placeholder.com/300x300?text=Linen+Pants',
        stock: 35,
        is_hot: true,
        rating: 4.6,
        reviews: 89,
        seller: sellerUser._id,
        tags: ['linen', 'lightweight', 'summer'],
      },
    ];

    // Clear existing products
    await Product.deleteMany({});

    const createdProducts = await Product.insertMany(testProducts);
    console.log('\n✅ Test products created:');
    createdProducts.forEach((product, index) => {
      console.log(`   ${index + 1}. ${product.name} - $${product.price}`);
    });

    console.log('\n✅ All test data created successfully!');
    console.log('\nYou can now:');
    console.log('1. Login at http://localhost:5173/login');
    console.log('2. Try the AI chatbot and ask about products!');
    
    process.exit(0);
  } catch (error) {
    console.error('❌ Error creating test data:', error);
    process.exit(1);
  }
};

createTestData();
