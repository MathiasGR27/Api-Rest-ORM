const express = require('express');
const mongoose = require('mongoose');
const app = express();
const autor = require('./routes/autor');
const genero = require('./routes/genero');
const libro = require('./routes/libro');

const port = 3000;

app.use(express.json());

// Rutas
app.use("/autor", autor);
app.use("/genero", genero);
app.use("/libro", libro);

const start = async () => {
    try {
        await mongoose.connect("mongodb://localhost:27017/Biblioteca");
        console.log("Conectada a la base de datos MongoDB");

        app.listen(port, () => {
            console.log("Escuchando desde el puerto " + port);
        });

    } catch (error) {
        console.log("No se pudo conectar a MongoDB: " + error);
    }
};

start();
