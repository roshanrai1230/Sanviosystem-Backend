import mongoose from "mongoose";

const orderSchema = new mongoose.Schema(
  {
    fullName: { type: String, required: true },
    address: { type: String, required: true },
    mobile: { type: String, required: true },
    email: { type: String, required: true },
    paymentMethod: { type: String, required: true },
    transactionId: { type: String, default: null,  },
    cart: [
      {
        _id: String,
        name: String,
        price: Number,
        quantity: Number,
        images: [String],
      },
    ],
    totalAmount: Number,
  },
  { timestamps: true }
);

export default mongoose.model("Order", orderSchema);
