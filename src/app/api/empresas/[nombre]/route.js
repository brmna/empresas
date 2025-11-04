import { connectDB } from "@/lib/db";
import Empresa from "@/models/Empresa";

export async function GET(req, context) {
  await connectDB();

  const { nombre } = await context.params;

  try {
    const empresa = await Empresa.findOne({
      nombre: { $regex: new RegExp(`^${nombre}$`, "i") },
    });

    if (!empresa) {
      return new Response(JSON.stringify({ mensaje: "No encontrada" }), { status: 404 });
    }

    return new Response(JSON.stringify(empresa), { status: 200 });
  } catch (error) {
    return new Response(JSON.stringify({ error: error.message }), { status: 500 });
  }
}
