const mongoose = require('mongoose');

const TouristSchema = new mongoose.Schema({
  touristId: { type: Number, required: true, unique: true },
  touristName: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  contactInfo: { type: String, maxlength: 20 }
}, { timestamps: true });

module.exports = mongoose.model('Tourist', TouristSchema);
