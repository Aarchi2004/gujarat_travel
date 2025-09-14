const mongoose = require('mongoose');

const DestinationSchema = new mongoose.Schema({
  destinationId: { type: Number, required: true, unique: true },
  adminEmail: { type: String },
  destinationName: { type: String, required: true },
  destinationLocation: { type: String },
  destinationType: { type: String }
}, { timestamps: true });

module.exports = mongoose.model('Destination', DestinationSchema);
