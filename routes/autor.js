const express = require('express');
const router = express.Router();
const AutorSchema = require('../models/autor');

// Obtener todos los autores
router.get("/", async (req, res) => {
    try {
        const autores = await AutorSchema.find();
        res.status(200).json(autores);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al obtener todos los autores" });
    }
});

// Obtener un autor por ID
router.get("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const autor = await AutorSchema.findById(id);
        if (!autor) {
            return res.status(404).json({ mensaje: "Autor no encontrado" });
        }
        res.status(200).json(autor);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al obtener el autor por ID" });
    }
});

// Crear un nuevo autor
router.post("/", async (req, res) => {
    try {
        const { nombre, nacionalidad } = req.body;
        const autor = await AutorSchema.create({ nombre, nacionalidad });
        res.status(201).json(autor);
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al crear el autor" });
    }
});

// Editar un autor existente
router.put("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const { nombre, nacionalidad } = req.body;
        const autor = await AutorSchema.findByIdAndUpdate(
            id,
            { nombre, nacionalidad },
            { new: true } 
        );
        if (!autor) {
            return res.status(404).json({ mensaje: "Autor no encontrado" });
        }
        res.status(200).json({
            mensaje: `El autor con id ${id} fue actualizado correctamente`,
            autor
        });
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al actualizar el autor" });
    }
});

// Eliminar un autor
router.delete("/:id", async (req, res) => {
    try {
        const { id } = req.params;
        const autor = await AutorSchema.findByIdAndDelete(id);
        if (!autor) {
            return res.status(404).json({ mensaje: "Autor no encontrado" });
        }
        res.status(200).json({ 
            mensaje: `El autor con id ${id} fue eliminado correctamente`
        });
    } catch (error) {
        console.log("Error:" + error);
        res.status(500).json({ mensaje: "Error al eliminar el autor" });
    }
});

module.exports = router;
