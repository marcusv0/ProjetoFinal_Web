import { useState, useEffect } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function Dashboard() {
  const [user, setUser] = useState(null);
  const [services, setServices] = useState([]);
  const [myAppointments, setMyAppointments] = useState([]);
  
  const [selectedService, setSelectedService] = useState('');
  const [date, setDate] = useState('');

  const [newService, setNewService] = useState({ name: '', price: '', duration: 30 });

  const navigate = useNavigate();

  useEffect(() => {
    const storedUser = localStorage.getItem('user');
    if (storedUser) {
      setUser(JSON.parse(storedUser));
    }
    fetchServices();
    fetchAppointments();
  }, []);

  const fetchServices = async () => {
    try {
      const { data } = await api.get('/services');
      setServices(data);
    } catch (error) {
      console.error("Erro ao buscar serviços", error);
    }
  };

  const fetchAppointments = async () => {
    try {
      const { data } = await api.get('/appointments');
      setMyAppointments(data);
    } catch (error) {
      console.error("Erro ao buscar agendamentos", error);
    }
  };

  const handleBooking = async (e) => {
    e.preventDefault();
    try {
      await api.post('/appointments', {
        serviceId: selectedService,
        date: date
      });
      alert('Agendamento realizado com sucesso!');
      fetchAppointments();
    } catch (error) {
      alert(error.response?.data?.message || 'Erro ao agendar');
    }
  };

  const handleLogout = () => {
    localStorage.clear();
    navigate('/');
  };

  const handleCreateService = async (e) => {
    e.preventDefault();
    try {
      await api.post('/services', newService);
      alert('Serviço criado!');
      setNewService({ name: '', price: '', duration: 30 });
      fetchServices();
    } catch (error) {
      alert('Erro ao criar serviço');
    }
  };

  return (
    <div style={{ padding: '20px', maxWidth: '800px', margin: '0 auto' }}>
      
      {}
      <header style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '20px', borderBottom: '1px solid #ccc', paddingBottom: '10px' }}>
        <h2>Olá, {user?.name} ({user?.role})</h2>
        <button onClick={handleLogout} style={{ background: 'red', color: 'white', border: 'none', padding: '5px 10px', cursor: 'pointer' }}>Sair</button>
      </header>

      {}
      {user?.role === 'admin' && (
        <div style={{ backgroundColor: '#cbcbcbff', padding: '15px', borderRadius: '5px', marginBottom: '20px', border: '1px solid #ffeeba' }}>
          <h3>👑 Painel Admin: Criar Serviço</h3>
          <form onSubmit={handleCreateService} style={{ display: 'flex', gap: '10px' }}>
            <input placeholder="Nome do Serviço" value={newService.name} onChange={e => setNewService({...newService, name: e.target.value})} required />
            <input placeholder="Preço" type="number" value={newService.price} onChange={e => setNewService({...newService, price: e.target.value})} required />
            <button type="submit">Adicionar Serviço</button>
          </form>
        </div>
      )}

      {}
      <div style={{ marginBottom: '30px' }}>
        <h3>📅 Agendar Novo Horário</h3>
        <form onSubmit={handleBooking} style={{ display: 'flex', flexDirection: 'column', gap: '10px', maxWidth: '400px' }}>
          
          <label>Escolha o Serviço:</label>
          <select value={selectedService} onChange={e => setSelectedService(e.target.value)} required style={{ padding: '8px' }}>
            <option value="">Selecione...</option>
            {services.map(s => (
              <option key={s._id} value={s._id}>{s.name} - R${s.price}</option>
            ))}
          </select>

          <label>Data e Hora:</label>
          <input 
            type="datetime-local" 
            value={date} 
            onChange={e => setDate(e.target.value)} 
            required 
            style={{ padding: '8px' }}
          />

          <button type="submit" style={{ padding: '10px', cursor: 'pointer', backgroundColor: '#28a745', color: 'white', border: 'none' }}>Confirmar Agendamento</button>
        </form>
      </div>

      {}
      <div>
        <h3>Meus Agendamentos</h3>
        {myAppointments.length === 0 ? <p>Nenhum agendamento encontrado.</p> : (
          <ul style={{ listStyle: 'none', padding: 0 }}>
            {myAppointments.map(app => (
              <li key={app._id} style={{ border: '1px solid #ddd', padding: '10px', marginBottom: '5px', borderRadius: '4px' }}>
                <strong>{app.service?.name}</strong> - {new Date(app.date).toLocaleString()} <br/>
                <small>Status: {app.status}</small>
              </li>
            ))}
          </ul>
        )}
      </div>

    </div>
  );
}

export default Dashboard;