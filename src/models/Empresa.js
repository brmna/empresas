import mongoose from "mongoose";

const empresaSchema = new mongoose.Schema({
  nombre: String,
  descripcion: String,
  correo: String,
  telefono: String,
  paginaWeb: String,
  imagen: String,
});

export default mongoose.models.Empresa ||
  mongoose.model("Empresa", empresaSchema);
