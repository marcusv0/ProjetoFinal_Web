const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  date: { type: Date, required: true },
  user: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
  service: { type: mongoose.Schema.Types.ObjectId, ref: 'Service', required: true },
  status: { type: String, enum: ['agendado', 'cancelado'], default: 'agendado' }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);