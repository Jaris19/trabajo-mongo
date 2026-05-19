const express = require('express');
const router = express.Router();
const tarea = require('../models/Task');


router.post('/', async (req, res) => {
    try {
        const nuevatarea = new tarea1(req.body);
        await nuevatarea.save();
        res.status(201).json({ ok: true, tarea1: nuevatarea });
    } catch (error) {
        res.status(400).json({ ok: false, error: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const filter = {};
        if (req.query.estado) filter.estado = req.query.estado;
        if (req.query.asignadoA) filter.asignadoA = req.query.asignadoA;


        const tareas = await tarea1.find(filter).populate('asignadoA', 'nombre email');
        res.status(200).json({ ok: true, tarea1 });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});


router.put('/:id', async (req, res) => {
    try {
        const tareaactualizada = await tarea1.findByIdAndUpdate(
            req.params.id, 
            req.body, 
            { new: true, runValidators: true }
        );
        if (!tareaactualizada) return res.status(404).json({ ok: false, msg: 'Tarea no encontrada' });
        res.status(200).json({ ok: true, tarea1: tareaactualizada });
    } catch (error) {
        res.status(400).json({ ok: false, error: error.message });
    }
});


router.delete('/:id', async (req, res) => {
    try {
        const tareaEliminada = await tarea.findByIdAndDelete(req.params.id);
        if (!tareaEliminada) return res.status(404).json({ ok: false, msg: 'La tarea no existe' });
        res.status(200).json({ ok: true, msg: 'Tarea eliminada de manera exitosa' });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;