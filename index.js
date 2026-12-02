// Configuración de variables de entorno
require('dotenv').config();

const express = require('express');
const cors = require('cors');
const db = require('./models');
const { sequelize } = db;

// Inicializamos la aplicación
const app = express();
const PORT = process.env.PORT || 3000;

// Middlewares
app.use(cors());
app.use(express.json());

// Ruta base (http://localhost:3000/)
app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a la API del Blog de Hybridge' });
});

// GET - Obtener todos los posts
app.get('/api/posts', (req, res) => {
    res.json({ message: 'Ruta de posts lista' });
});

// Estrategia Login (local) - Descomentar e importar passport cuando la configures
// const passport = require('passport');
// passport.use('local', ...);

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`);
});