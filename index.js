//configuracion de variables de entorno
require('dotenv').config();

const express = require('express');
const db = require('./models');
const {sequelize} = db;


// Inicializamos la aplicacion
const app = express();
const PORT = process.env.PORT || 3000;

// Iniciar el servidor
app.listen(PORT, () => {
    console.log(`Servidor iniciado en el puerto ${PORT}`)
});

//Middleware
app.use(cors());
app.use(express.json());

// Ruta base (http://localhost:3000/)
app.get('/', (req, res) => {
    res.json({ message: 'Bienvenido a la API del Blog de Hybridge' })
});

//GET - Obtener todos los posts
app.get('/api/posts', (req, res) => {
   
});

// Estrategia Login (local)
passport.use('local',
    // Passport strategy configuration
);
    


    
