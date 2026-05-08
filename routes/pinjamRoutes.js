const express = require('express');
const router = express.Router();
const ctrl = require('../controllers/pinjamController');

router.get('/', ctrl.getAll);
router.get('/:id', ctrl.getById);
router.post('/', ctrl.tambahPinjam);
router.put('/:id', ctrl.updatePinjam);
router.delete('/:id', ctrl.delete);

module.exports = router;