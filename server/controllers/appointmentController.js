const Appointment = require('../models/Appointment');

exports.createAppointment = async (req, res) => {
  try {
    const { date, serviceId } = req.body;
    const userId = req.user.id; 

    const appointmentDate = new Date(date);

    const existing = await Appointment.findOne({ date: appointmentDate });
    
    if (existing) {
      return res.status(409).json({ message: 'Horário já ocupado! Escolha outro.' });
    }

    const newAppointment = new Appointment({
      date: appointmentDate,
      user: userId,
      service: serviceId
    });

    await newAppointment.save();
    res.status(201).json({ message: 'Agendado com sucesso!', appointment: newAppointment });

  } catch (error) {
    res.status(500).json({ error: error.message });
  }
};

exports.getMyAppointments = async (req, res) => {
  try {
    const appointments = await Appointment.find({ user: req.user.id }).populate('service');
    res.json(appointments);
  } catch (error) {
    res.status(500).json({ error: 'Erro ao buscar agendamentos' });
  }
};