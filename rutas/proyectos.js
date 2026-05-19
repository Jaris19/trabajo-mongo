const express = require('express');
const router = express.Router();
const proyectos = require('../models/Project');


router.post('/', async (req, res) => {
    try {
        const nuevoproyecto = new proyectos(req.body);
        await nuevoproyecto.save();
        res.status(201).json({ ok: true, proyecto: nuevoproyecto });
    } catch (error) {
        res.status(400).json({ ok: false, error: error.message });
    }
});


router.get('/', async (req, res) => {
    try {
        const proyectos = await proyecto.find().populate('tareas');
        res.status(200).json({ ok: true, proyectos });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});


router.get('/:id', async (req, res) => {
    try {
        const proyecto = await proyecto.findById(req.params.id)
            .populate({
                path: 'tareas',
                populate: { path: 'asignadoA', select: 'nombre email' } 
            });
            
        if (!proyecto) return res.status(404).json({ ok: false, msg: 'proyecto no encontrado' });
        res.status(200).json({ ok: true, proyecto });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

router.delete('/:id', async (req, res) => {
    try {
        const proyectoeliminado = await proyecto.findByIdAndDelete(req.params.id);
        if (!proyectoeliminado) return res.status(404).json({ ok: false, msg: 'El proyecto no existe' });
        res.status(200).json({ ok: true, msg: 'proyecto eliminado correctamente' });
    } catch (error) {
        res.status(500).json({ ok: false, error: error.message });
    }
});

module.exports = router;