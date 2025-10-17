import express from 'express';
import multer from 'multer';
import cloudinary from '../config/cloudinaryConfig.js';
import streamifier from 'streamifier';
import Product from '../models/Product.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() });

// 🟢 Upload Product (POST)
// Upload Product (Cloudinary se URLs aayenge)
router.post('/', async (req, res) => {
  try {
    const { name, description, price, offer, rating, category, images } = req.body;

    // Validation
    if (!name || !price || !category || !images || images.length === 0) {
      return res.status(400).json({ error: "Missing required fields or images" });
    }

    const product = new Product({
      name,
      description,
      price,
      offer,
      rating,
      category,
      images,
    });

    await product.save();

    res.status(201).json({ message: "Product uploaded successfully", product });
  } catch (error) {
    console.error("Error saving product:", error);
    res.status(500).json({ error: error.message });
  }
});

// DELETE product by ID
router.delete('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const deletedProduct = await Product.findByIdAndDelete(id);

    if (!deletedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: '✅ Product deleted successfully' });
  } catch (error) {
    console.error('❌ Error deleting product:', error);
    res.status(500).json({ error: error.message });
  }
});



// 🟢 Get All Products (GET)
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error('Error fetching products:', error);
    res.status(500).json({ error: 'Server error while fetching products' });
  }
});

export default router;
