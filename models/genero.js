const mongoose = require("mongoose");

const GeneroSchema = new mongoose.Schema(
  {
    nombre: { 
        type: String, 
        required: true 
    },
    descripcion: { 
        type: String 
    },
    createdAt: { 
        type: Date, 
        default: Date.now 
    }
  },
  {
    collection: "generos"
  }
);

module.exports = mongoose.model("Genero", GeneroSchema);