import mongoose from "mongoose";

const bookingSchema = new mongoose.Schema({
  booking_id: { type: Number, required: true, unique: true },
  package_id: { type: Number, required: true, ref: "Package" },
  tourist_id: { type: Number, required: true, ref: "Tourist" },
  travel_date: { type: Date, required: true },
  no_of_persons: { type: Number, required: true },
  booking_status: { type: String, required: true, maxlength: 10 }
});

export default mongoose.model("Booking", bookingSchema);
