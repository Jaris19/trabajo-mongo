const express = require('express');
const router = express.Router();
const usuario = require('../models/User');


router.post('/', async (req, res) => {
    try {
        const nuevousuario = new usuario1(req.body);
        await nuevousuario.save();
        res.status(201).json({ ok: true, usuario1: nuevoUsuario });
    } catch (error) {
        res.status(400).json({ ok: false, error: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const usuarios = await usuario1.find();
        res.status(200).json({ ok: true, usuario1 });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;