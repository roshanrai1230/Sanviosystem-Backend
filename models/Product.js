import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: String,
  price: { type: Number, required: false },
  offer: Number,
  rating: Number,
  category: { type: String, required: true },
  images: [String], // array of Cloudinary URLs
});

const Product = mongoose.model('Product', productSchema);

export default Product;
