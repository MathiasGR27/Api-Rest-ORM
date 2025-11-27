const mongoose = require("mongoose");
const LibroSchema = new mongoose.Schema(
  {
    titulo: { 
      type: String, 
      required: true 
    },
    editorial: { 
      type: String, 
      default: null 
    },
    id_autor: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Autor",  
      required: true
    },
    id_genero: {
      type: mongoose.Schema.Types.ObjectId,
      ref: "Genero",  
      required: true
    },
    createdAt: {
      type: Date,
      default: Date.now
    }
  },
  {
    collection: "libros"
  }
);
module.exports = mongoose.model("Libro", LibroSchema);
