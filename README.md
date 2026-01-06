# Sistema de Agendamento Full Stack

> Projeto Final de Arquitetura Web.  
> Sistema de Agendamento de Serviços com arquitetura MVC, API RESTful e Interface React (SPA).

---

## Sobre o Projeto

O **Sistema de Agendamento** é uma aplicação web desenvolvida para resolver conflitos de horários em prestadores de serviços.

O sistema aplica conceitos de validação no Backend para impedir **Double Booking** (dois clientes no mesmo horário), permitindo:

1. **Clientes:** Cadastro, login, visualização de serviços e agendamento.  
2. **Administradores:** Painel exclusivo para cadastrar novos serviços (com preço e duração) e visualizar a agenda do dia.

A aplicação segue a separação estrita entre **Backend** (API Node.js/Express) e **Frontend** (React.js/Vite).

---

## Tecnologias Utilizadas

Stack **MERN**:

### Backend (API & Dados)
- **Node.js**
- **Express**
- **MongoDB** (Local)
- **Mongoose**
- **JWT & Bcrypt**

### Frontend (Interface)
- **React.js**
- **Vite**
- **Axios**
- **React Router**

---

## Pré-requisitos

- [Node.js](https://nodejs.org/en/) (v18+)
- [MongoDB Community Server](https://www.mongodb.com/try/download/community) (porta 27017)

---

## Como Rodar o Projeto

### 1. Backend (Servidor)

```bash
cd server
npm install
```

Crie um arquivo `.env` dentro da pasta `server` com o conteúdo:

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/sistema-agendamento
JWT_SECRET=chave_secreta_teste
```

Inicie o servidor:

```bash
node server.js
```

Aguarde a mensagem: **MongoDB Conectado**.

---

### 2. Frontend (Cliente)

```bash
cd client
npm install
npm run dev
```

Acesse: `http://localhost:5173`

---

## Acesso Administrativo

Um administrador padrão é criado automaticamente ao iniciar o servidor:

| Perfil | Email | Senha | Funcionalidades |
|------|-------|-------|-----------------|
| Admin | admin@admin.com | 12345 | Criar serviços, visualizar agenda |

Para testar como cliente, utilize a opção **Cadastre-se**.

---

## Autores

- **Marcus Vinícius**
- **Filipe Gabriel**
