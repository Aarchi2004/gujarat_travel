import mongoose from "mongoose";

const packageSchema = new mongoose.Schema(
  {
    name: { type: String, required: true },
    description: { type: String, required: true },
    price: { type: Number, required: true },
    image: { type: String }, // store image filename
  },
  { timestamps: true }
);

export default mongoose.model("Package", packageSchema);
