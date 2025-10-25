import express from 'express';
import multer from 'multer';
import streamifier from 'streamifier';
import cloudinary from '../config/cloudinaryConfig.js';
import Product from '../models/Product.js';

const router = express.Router();
const upload = multer({ storage: multer.memoryStorage() }); // store file in memory

// 🟢 Get all products
router.get('/', async (req, res) => {
  try {
    const products = await Product.find();
    res.status(200).json(products);
  } catch (error) {
    console.error('❌ Error fetching products:', error);
    res.status(500).json({ error: 'Server error while fetching products' });
  }
});

// 🟢 Create new product
router.post('/', async (req, res) => {
  try {
    const { name, description, price, offer, rating, category, images } = req.body;

    if (!name || !category || !images || images.length === 0) {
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
    console.error('❌ Error saving product:', error);
    res.status(500).json({ error: error.message });
  }
});

// 🟢 Delete product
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

// 🟡 Update product info (name, price, category, description, etc.)
// 🟡 Update product info (name, price, category, description, etc.)
router.put('/:id', async (req, res) => {
  try {
    const { id } = req.params;
    const { name, price, category, description, offer, rating, images } = req.body;

    const updateData = {};
    if (name !== undefined) updateData.name = name;
    if (price !== undefined) updateData.price = price;
    if (category !== undefined) updateData.category = category;
    if (description !== undefined) updateData.description = description;
    if (offer !== undefined) updateData.offer = offer;
    if (rating !== undefined) updateData.rating = rating;
    if (images !== undefined) updateData.images = images;

    const updatedProduct = await Product.findByIdAndUpdate(id, updateData, { new: true });

    if (!updatedProduct) {
      return res.status(404).json({ error: 'Product not found' });
    }

    res.json({ message: '✅ Product updated successfully', updatedProduct });
  } catch (error) {
    console.error('❌ Error updating product:', error);
    res.status(500).json({ error: error.message });
  }
});

// 🟢 Update product image
router.put('/:id/image', upload.single('image'), async (req, res) => {
  try {
    const { id } = req.params;

    if (!req.file) {
      return res.status(400).json({ error: "No image file uploaded" });
    }

    const streamUpload = (fileBuffer) => {
      return new Promise((resolve, reject) => {
        const stream = cloudinary.uploader.upload_stream(
          { folder: 'products' },
          (error, result) => {
            if (error) return reject(error);
            resolve(result);
          }
        );
        streamifier.createReadStream(fileBuffer).pipe(stream);
      });
    };

    const result = await streamUpload(req.file.buffer);

    const product = await Product.findByIdAndUpdate(
      id,
      { $push: { images: result.secure_url } },
      { new: true }
    );

    if (!product) return res.status(404).json({ error: "Product not found" });

    res.json({ message: '✅ Image updated successfully', product });
  } catch (error) {
    console.error('❌ Error updating image:', error);
    res.status(500).json({ error: error.message });
  }
});


export default router;
