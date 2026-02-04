const express = require('express');
const cors = require('cors');
const app = express();

app.use(cors());
app.use(express.json());

let users = [];

app.get('/test', (req, res) => {
    res.json({ message: 'Server is working!', users: users.length });
});

app.post('/register', (req, res) => {
    const { name, email, password, role } = req.body;
    console.log('Register:', { name, email, role });
    
    if (users.find(u => u.email === email)) {
        return res.status(400).json({ msg: 'User already exists' });
    }
    
    const newUser = { id: Date.now().toString(), name, email, password, role: role || 'user' };
    users.push(newUser);
    
    res.json({ token: 'token_' + newUser.id, msg: 'Registration successful' });
});

app.post('/login', (req, res) => {
    const { email, password } = req.body;
    console.log('Login:', { email });
    
    const user = users.find(u => u.email === email && u.password === password);
    
    if (!user) {
        return res.status(400).json({ msg: 'Invalid credentials' });
    }
    
    res.json({ token: 'token_' + user.id, msg: 'Login successful' });
});

const PORT = 3001;
const HOST = '0.0.0.0';

app.listen(PORT, HOST, () => {
    console.log(`Server running on http://${HOST}:${PORT}`);
    console.log(`Test: http://localhost:${PORT}/test`);
});
