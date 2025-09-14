import mongoose from "mongoose";

const billSchema = new mongoose.Schema({
  bill_id: { type: Number, required: true, unique: true },
  booking_id: { type: Number, required: true, ref: "Booking" },
  total_amount: { type: Number, required: true },
  bill_date: { type: Date, required: true },
  payment_status: { type: String, required: true, maxlength: 20 }
});

export default mongoose.model("Bill", billSchema);
