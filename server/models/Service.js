const mongoose = require('mongoose');

const ServiceSchema = new mongoose.Schema({
  name: { type: String, required: true },
  price: { type: Number, required: true },
  description: { type: String },
  duration: { type: Number, default: 30 }   
});

module.exports = mongoose.model('Service', ServiceSchema);