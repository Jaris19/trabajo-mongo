const express = require('express');
const mongoose = require('mongoose');
require('dotenv').config();

const app = express();


app.use(express.json());


const MONGO_URI = process.env.MONGO_URI || 'mongodb://localhost:27017/gestion_tareas';
mongoose.connect(MONGO_URI)
    .then(() => console.log('Conexión exitosa a MongoDB'))
    .catch(err => console.error('Error de conexión a MongoDB:', err));

app.use('/api/usuarios', require('./routes/userRoutes'));
app.use('/api/tareas', require('./routes/taskRoutes'));


app.use((err, req, res, next) => {
    console.error(err.stack);
    res.status(500).json({ ok: false, msg: 'Error interno del servidor backend' });
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => {
    console.log("Servidor ejecutándose de manera óptima en el puerto ${PORT}");
});