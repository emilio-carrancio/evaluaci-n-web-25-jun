const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();

// Middlewares
app.use(cors());
app.use(express.json());

// Servir los archivos de la carpeta 'public'
app.use(express.static(path.join(__dirname, 'public')));

// Configuración de conexión a la base de datos de Laragon
const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      // Usuario por defecto en Laragon
    password: '',      // Déjalo vacío si no pusiste contraseña
    database: 'zona_gamer' // El nombre de la base de datos que creaste
});

db.connect((err) => {
    if (err) {
        console.error('Error conectando a la base de datos:', err);
        return;
    }
    console.log('Conectado a la base de datos MySQL');
});

// Endpoint para guardar los datos del formulario
app.post('/api/juegos', (req, res) => {
    const { titulo, genero, horas, email } = req.body;
    const sql = "INSERT INTO juegos (titulo, genero, horas, email) VALUES (?,?,?,?)";
    
    db.query(sql, [titulo, genero, horas, email], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).json({ error: "Error al guardar en la base de datos" });
        }
        res.status(201).json({ message: "Juego guardado correctamente" });
    });
});

// Iniciar el servidor
app.listen(3000, () => {
    console.log('Servidor corriendo en http://localhost:3000');
});