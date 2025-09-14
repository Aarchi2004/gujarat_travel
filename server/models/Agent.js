const mongoose = require('mongoose');

const AgentSchema = new mongoose.Schema({
  agentId: { type: Number, required: true, unique: true },
  agentName: { type: String, required: true, maxlength: 100 },
  email: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  contactInfo: { type: String, maxlength: 20 }
}, { timestamps: true });

module.exports = mongoose.model('Agent', AgentSchema);
