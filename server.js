const express = require('express');
const cors = require('cors');
const fs = require('fs');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static(__dirname));

// DB file
const DB_FILE = 'db.json';

// Initialize DB
if (!fs.existsSync(DB_FILE)) {
    fs.writeFileSync(DB_FILE, JSON.stringify({ users: [], bookings: [], contacts: [] }, null, 2));
}

function readDB() {
    return JSON.parse(fs.readFileSync(DB_FILE));
}

function writeDB(data) {
    fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2));
}

// ===== SIGNUP =====
app.post('/signup', (req, res) => {
    const { name, email, password } = req.body;
    const db = readDB();

    const exists = db.users.find(u => u.email === email);
    if (exists) return res.json({ success: false, message: 'Email already registered!' });

    db.users.push({ id: Date.now(), name, email, password });
    writeDB(db);
    res.json({ success: true, message: 'Signup successful!' });
});

// ===== LOGIN =====
app.post('/login', (req, res) => {
    const { email, password } = req.body;
    const db = readDB();

    const user = db.users.find(u => u.email === email && u.password === password);
    if (!user) return res.json({ success: false, message: 'Invalid email or password!' });

    res.json({ success: true, message: 'Login successful!', user: { id: user.id, name: user.name, email: user.email } });
});

// ===== BOOKING =====
app.post('/booking', (req, res) => {
    const db = readDB();
    db.bookings.push({ id: Date.now(), ...req.body });
    writeDB(db);
    res.json({ success: true, message: 'Booking saved!' });
});

// ===== CONTACT =====
app.post('/contact', (req, res) => {
    const db = readDB();
    db.contacts.push({ id: Date.now(), ...req.body });
    writeDB(db);
    res.json({ success: true, message: 'Message saved!' });
});

app.listen(PORT, () => {
    console.log(`Server running at http://localhost:${PORT}`);
});