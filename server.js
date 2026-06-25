const express = require('express');
const mysql = require('mysql2'); 
const path = require('path');
const app = express();

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));


const db = mysql.createConnection({
    host: 'localhost',
    user: 'root',      
    password: '',      
    database: 'zona_gamer' 
});

db.connect((err) => {
    if (err) console.error('Error al conectar DB:', err);
    else console.log('Conectado a la base de datos.');
});


app.post('/api/juegos', (req, res) => {
    const { titulo, genero, horas, email } = req.body;
    const sql = 'INSERT INTO juegos (titulo, genero, horas, email) VALUES (?, ?, ?, ?)';
    
    db.query(sql, [titulo, genero, horas, email], (err, result) => {
        if (err) {
            console.error(err);
            return res.status(500).send('Error al guardar');
        }
        res.status(200).send('Juego guardado en la base de datos');
    });
});

app.listen(3000, () => console.log('Servidor en http://localhost:3000'));
