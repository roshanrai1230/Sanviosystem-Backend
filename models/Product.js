// import mongoose from 'mongoose';

// const productSchema = new mongoose.Schema({
//   name: { type: String, required: true },
//   description: String,
//   price: { type: Number, required: false },
//   offer: Number,
//   rating: Number,
//   category: { type: String, required: true },
//   images: [String], 
// });

// const Product = mongoose.model('Product', productSchema);

// export default Product;


import mongoose from 'mongoose';

const productSchema = new mongoose.Schema({
  name: { type: String, required: true },
  description: { type: String, default: "" },
  price: { type: Number, required: true },
  offer: { type: Number, default: 0 }, // optional field for manual offer
  discountPercentage: { type: Number, default: 0 }, // 👈 new field
  rating: { type: Number, default: 0 },
  category: { type: String, required: true },
  images: { type: [String], default: [] }, // array of Cloudinary URLs
}, { timestamps: true }); // timestamps optional, but useful

const Product = mongoose.model('Product', productSchema);

export default Product;
