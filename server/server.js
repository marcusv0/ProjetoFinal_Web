require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const cors = require('cors');
const bcrypt = require('bcryptjs');
const User = require('./models/User');

const authRoutes = require('./routes/authRoutes');
const serviceRoutes = require('./routes/serviceRoutes');
const appointmentRoutes = require('./routes/appointmentRoutes');

const app = express();

app.use(cors());
app.use(express.json());

mongoose.connect(process.env.MONGO_URI)
  .then(() => {
    console.log('MongoDB Conectado');
    criarAdminInicial();
  })
  .catch(err => console.error('Erro no Mongo:', err));

app.use('/api/auth', authRoutes);
app.use('/api/services', serviceRoutes);
app.use('/api/appointments', appointmentRoutes);

async function criarAdminInicial() {
  try {
    const userExistente = await User.findOne({ email: 'admin@admin.com' });
    
    if (!userExistente) {
      const salt = await bcrypt.genSalt(10);
      const hashedPassword = await bcrypt.hash('12345', salt);

      const admin = new User({
        name: 'Administrador Padrão',
        email: 'admin@admin.com',
        password: hashedPassword,
        role: 'admin'
      });

      await admin.save();
      console.log('Admin padrão criado: admin@admin.com / 12345');
    } 
  } catch (error) {
    console.error('Erro ao criar admin:', error);
  }
}

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Servidor rodando na porta ${PORT}`));