const Buku = require('../models/Buku');

exports.getAll = async (req, res) => res.json(await Buku.find());
exports.getById = async (req, res) => res.json(await Buku.findById(req.params.id));
exports.create = async (req, res) => res.status(201).json(await Buku.create(req.body));
exports.update = async (req, res) => res.json(await Buku.findByIdAndUpdate(req.params.id, req.body, { new: true }));
exports.delete = async (req, res) => {
    await Buku.findByIdAndDelete(req.params.id);
    res.json({ message: "Buku dihapus" });
};