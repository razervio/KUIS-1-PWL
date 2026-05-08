require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');

const app = express();
app.use(express.json());

// Koneksi Database
mongoose.connect(process.env.MONGO_URI)
    .then(() => console.log('✅ Terhubung ke MongoDB: kuis-1-pwl'))
    .catch(err => console.error('❌ Gagal Koneksi:', err));

// Routes
app.use('/api/buku', require('./routes/bukuRoutes'));
app.use('/api/peminjaman', require('./routes/pinjamRoutes'));

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => console.log(`🚀 Server running on http://localhost:${PORT}`));