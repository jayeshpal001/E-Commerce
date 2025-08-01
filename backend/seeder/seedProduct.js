const mongoose = require('mongoose');
const dotenv = require('dotenv');
const Product = require('../models/ProductModel');
const products = require('../data/products');
const connectDB = require('../config/dbConnect');

dotenv.config();

const importData = async () => {
  try {
    await connectDB();
    await Product.deleteMany(); // Clear old data
    const createdProducts = await Product.insertMany(products);
    console.log('Sample Products Inserted!');
    process.exit();
  } catch (error) {
    console.error('Error seeding data:', error);
    process.exit(1);
  }
};

importData();
