const mongoose = require("mongoose");

const Autor = require("./models/autor");
const Genero = require("./models/genero");
const Libro = require("./models/libro");

const iniciar = async () => {
  try {
    await mongoose.connect("mongodb://localhost:27017/Biblioteca", {
    });

    console.log("Conectada a la base de datos");

    await mongoose.connection.db.dropDatabase();
    console.log("Base de datos creada");

    // Crear las colecciones
    await Autor.init();
    await Genero.init();
    await Libro.init();
    console.log("Colecciones creadas");

    process.exit(0);

  } catch (error) {
    console.log("Error: " + error);
  }
};

iniciar();
