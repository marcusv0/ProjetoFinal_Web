import { useState } from 'react';
import api from '../services/api';
import { useNavigate } from 'react-router-dom';

function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [formData, setFormData] = useState({ name: '', email: '', password: '' });
  const navigate = useNavigate();

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const endpoint = isLogin ? '/auth/login' : '/auth/register';

    try {
      const { data } = await api.post(endpoint, formData);

      if (isLogin) {
        localStorage.setItem('token', data.token);
        localStorage.setItem('user', JSON.stringify(data.user));
        alert('Bem-vindo!');
        navigate('/dashboard');
      } else {
        alert('Cadastro realizado! Faça login agora.');
        setIsLogin(true);
      }
    } catch (error) {
      alert(error.response?.data?.message || 'Erro na operação');
    }
  };

  return (
    <div style={{ padding: '50px', maxWidth: '400px', margin: '0 auto' }}>
      <h1>{isLogin ? 'Entrar' : 'Criar Conta'}</h1>
      <form onSubmit={handleSubmit} style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
        
        {!isLogin && (
          <input 
            name="name" 
            placeholder="Nome Completo" 
            onChange={handleChange} 
            required 
          />
        )}
        
        <input 
          name="email" 
          type="email" 
          placeholder="E-mail" 
          onChange={handleChange} 
          required 
        />
        
        <input 
          name="password" 
          type="password" 
          placeholder="Senha" 
          onChange={handleChange} 
          required 
        />
        
        <button type="submit">{isLogin ? 'Entrar' : 'Cadastrar'}</button>
      </form>

      <button 
        onClick={() => setIsLogin(!isLogin)} 
        style={{ marginTop: '20px', background: 'none', border: 'none', color: 'blue', cursor: 'pointer' }}
      >
        {isLogin ? 'Não tem conta? Cadastre-se' : 'Já tem conta? Faça Login'}
      </button>
    </div>
  );
}

export default Auth;