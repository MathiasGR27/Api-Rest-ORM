const express = require('express');
const router = express.Router();
const GeneroSchema = require('../models/genero');

// Obtener todos los géneros
router.get("/", async (req, res) => {
    try {
        const generos = await GeneroSchema.find();
        res.status(200).json(generos);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al obtener los géneros" });
    }
});

// Obtener un género por ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const genero = await GeneroSchema.findById(id);
        if (!genero) {
            return res.status(404).json({ mensaje: "Género no encontrado" });
        }
        res.status(200).json(genero);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al obtener el género por ID" });
    }
});

// Crear un nuevo género
router.post("/", async (req, res) => {
    try {
        const { nombre, descripcion } = req.body;
        const genero = await GeneroSchema.create({ nombre, descripcion });
        res.status(201).json(genero);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al crear el género" });
    }
});

// Actualizar un género
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, descripcion } = req.body;
        const genero = await GeneroSchema.findByIdAndUpdate(
            id,
            { nombre, descripcion },
            { new: true } // devuelve el actualizado
        );
        if (!genero) {
            return res.status(404).json({ mensaje: "Género no encontrado" });
        }
        res.status(200).json({
            genero,
            mensaje: `El género con el id ${id} se actualizó correctamente`
        });
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al actualizar el género" });
    }
});

// Eliminar un género
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const genero = await GeneroSchema.findByIdAndDelete(id);
        if (!genero) {
            return res.status(404).json({ mensaje: "Género no encontrado" });
        }
        res.status(200).json({
            mensaje: `El género con el id ${id} se eliminó correctamente`
        });
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al eliminar el género" });
    }
});

module.exports = router;
