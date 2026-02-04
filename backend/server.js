const express = require('express');
const cors = require('cors');

const app = express();


app.use(cors());
app.use(express.json());


let users = [];


app.get('/api/health', (req, res) => {
  res.json({ ok: true, users: users.length, message: 'Server is working!' });
});


app.get('/test', (req, res) => {
  res.json({ message: 'Server is working!', users: users.length });
});


app.post('/api/auth/register', (req, res) => {
  try {
    const { name, email, password, role } = req.body;
    console.log('Register request:', { name, email, role });
    
    
    if (users.find(u => u.email === email)) {
      return res.status(400).json({ msg: 'User already exists' });
    }
    
    
    const newUser = {
      id: Date.now().toString(),
      name,
      email,
      password, 
      role: role || 'user',
      date: new Date()
    };
    
    users.push(newUser);
    console.log('User registered successfully:', newUser.email);
    
    res.json({ 
      token: 'token_' + newUser.id,
      msg: 'Registration successful',
      user: { id: newUser.id, name: newUser.name, email: newUser.email, role: newUser.role }
    });
  } catch (error) {
    console.error('Register error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});


app.post('/api/auth/login', (req, res) => {
  try {
    const { email, password } = req.body;
    console.log('Login request:', { email });
    
   
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
      return res.status(400).json({ msg: 'Invalid credentials' });
    }
    
    console.log('User logged in successfully:', user.email);
    
    res.json({ 
      token: 'token_' + user.id,
      msg: 'Login successful',
      user: { id: user.id, name: user.name, email: user.email, role: user.role }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});


app.get('/api/auth/me', (req, res) => {
  try {
    const token = req.headers.authorization;
    if (!token || !token.startsWith('token_')) {
      return res.status(401).json({ msg: 'No token provided' });
    }
    
    const userId = token.replace('token_', '');
    const user = users.find(u => u.id === userId);
    
    if (!user) {
      return res.status(404).json({ msg: 'User not found' });
    }
    
    const { password, ...userWithoutPassword } = user;
    res.json({ user: userWithoutPassword });
  } catch (error) {
    console.error('Me error:', error);
    res.status(500).json({ msg: 'Server error' });
  }
});


app.get('/api/users', (req, res) => {
  const safeUsers = users.map(user => ({
    id: user.id,
    name: user.name,
    email: user.email,
    role: user.role,
    date: user.date
  }));
  res.json(safeUsers);
});


const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
  console.log(`🚀 Server running on port ${PORT}`);
  console.log(`➡️  Test: http://localhost:${PORT}/test`);
  console.log(`➡️  Health: http://localhost:${PORT}/api/health`);
  console.log(`➡️  Register: POST http://localhost:${PORT}/api/auth/register`);
  console.log(`➡️  Login: POST http://localhost:${PORT}/api/auth/login`);
});

module.exports = app;