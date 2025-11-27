const express = require('express');
const router = express.Router();
const LibroSchema = require('../models/libro');
const AutorSchema = require('../models/autor');
const GeneroSchema = require('../models/genero');

//Para obtener todos los libros
router.get("/", async (req, res) => {
  try {
    const libros = await LibroSchema
      .find()
      .populate({
        path: "id_autor",
        select: "nombre nacionalidad"
      })
      .populate({
        path: "id_genero",
        select: "nombre descripcion"
      });
    res.status(200).json(libros);
  } catch (error) {
    console.log("Error:", error);
    res.status(500).json({ mensaje: "No se pudieron obtener los libros" });
  }
});


//Obtener un libro por Id
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const libro = await LibroSchema.findById(id)
            .populate("id_autor", "nombre nacionalidad")
            .populate("id_genero", "nombre descripcion");
        if (!libro) {
            return res.status(404).json({ mensaje: "No existe el libro" });
        }
        res.status(200).json(libro);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "No se pudo obtener el libro" });
    }
});

//Obtener libros por Id de Autor
router.get("/autor/:id_autor", async (req, res) => {
    try {
        const { id_autor } = req.params;
        const libros = await LibroSchema.find({ id_autor });
        if (libros.length === 0) {
            return res.status(404).json({ mensaje: "No hay libros de ese autor" });
        }
        res.status(200).json(libros);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "No se pudo obtener" });
    }
});

//Obtener libros por Id de genero
router.get("/genero/:id_genero", async (req, res) => {
    try {
        const { id_genero } = req.params;
        const libros = await LibroSchema.find({ id_genero });
        if (!libros.length) {
            return res.status(404).json({ mensaje: "No hay libros con ese género" });
        }
        res.status(200).json(libros);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "No se pudo obtener" });
    }
});

//Crear un nuevo Libro
router.post("/", async (req, res) => {
    try {
        const { titulo, editorial, id_autor, id_genero } = req.body;
        const autor = await AutorSchema.findById(id_autor);
        if (!autor) {
            return res.status(404).json({ "mensaje":"No existe la clave foranea id_autor" });
        }
        const genero = await GeneroSchema.findById(id_genero);
        if (!genero) {
            return res.status(404).json({ "mensaje":"No existe la clave foranea id_genero" });
        }
        const libro = await LibroSchema.create({ titulo, editorial, id_autor, id_genero });
        res.status(201).json(libro);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ "mensaje":"Error al crear el libro" });
    }
});

//Editar un libro existente
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const libro = await LibroSchema.findByIdAndUpdate(
            id,
            req.body,
            { new: true }
        );
        if (!libro) {
            return res.status(404).json({ mensaje: "No existe el libro" });
        }
        res.status(200).json({ libro, mensaje: "Libro actualizado correctamente" });
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al actualizar" });
    }
});

//Eliminar un libro 
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const libro = await LibroSchema.findByIdAndDelete(id);
        if (!libro) {
            return res.status(404).json({ mensaje: "No existe el libro" });
        }
        res.status(200).json({ mensaje: "Libro eliminado correctamente" });
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al eliminar" });
    }
});

module.exports = router;