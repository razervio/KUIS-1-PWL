const Peminjaman = require('../models/Peminjaman');
const Buku = require('../models/Buku');

exports.tambahPinjam = async (req, res) => {
    try {
        const pinjam = await Peminjaman.create(req.body);
        // Otomatis kurangi stok buku
        await Buku.findByIdAndUpdate(req.body.id_buku, { $inc: { stok: -1 } });
        res.status(201).json(pinjam);
    } catch (err) { res.status(400).json({ error: err.message }); }
};

exports.updatePinjam = async (req, res) => {
    try {
        const lama = await Peminjaman.findById(req.params.id);
        const baru = await Peminjaman.findByIdAndUpdate(req.params.id, req.body, { new: true });
        // Jika is_return diubah dari false ke true, tambah stok kembali
        if (!lama.is_return && req.body.is_return === true) {
            await Buku.findByIdAndUpdate(baru.id_buku, { $inc: { stok: 1 } });
        }
        res.json(baru);
    } catch (err) { res.status(400).json({ error: err.message }); }
};

exports.getAll = async (req, res) => res.json(await Peminjaman.find().populate('id_buku'));
exports.getById = async (req, res) => res.json(await Peminjaman.findById(req.params.id).populate('id_buku'));
exports.delete = async (req, res) => {
    await Peminjaman.findByIdAndDelete(req.params.id);
    res.json({ message: "Data dihapus" });
};