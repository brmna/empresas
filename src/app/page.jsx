"use client";
import { useState } from "react";

export default function Home() {
  const [nombre, setNombre] = useState("");
  const [empresa, setEmpresa] = useState(null);
  const [mensaje, setMensaje] = useState("");

  async function buscar() {
    setMensaje("Buscando...");
    setEmpresa(null);

    const res = await fetch(`/api/empresas/${nombre}`);
    const data = await res.json();

    if (res.status === 200) {
      setEmpresa(data);
      setMensaje("");
    } else {
      setMensaje(data.mensaje || "Error al buscar");
    }
  }

  return (
    <main className="p-8">
      <h1 className="text-white text-2xl font-bold mb-4">Directorio de Software</h1>

      <form onSubmit={(e) => {
        e.preventDefault();
        buscar();
      }}
      className=" border flex gap-2 mb-4">
        <input type="text" value={nombre} onChange={(e) => setNombre(e.target.value)}
        placeholder="Escribe el nombre" className="text-white border p-2 rounded"/>

        <button type="submit" className="bg-black text-white px-4 rounded">Buscar</button>
      </form>

      {mensaje && <p>{mensaje}</p>}

      {empresa && (
        <div className="bg-slate-900/90 border border-white p-4 rounded shadow w-fit">
          <h2 className="text-white text-xl font-semibold">{empresa.nombre}</h2>
          <p className="text-white">{empresa.descripcion}</p>
          <p className="text-white"><b>Correo:</b> {empresa.correo}</p>
          <p className="text-white"><b>Teléfono:</b> {empresa.telefono}</p>
          <p>
            <b className="text-white">Web:</b>{" "}
            <a href={empresa.paginaWeb} target="_blank" className="text-blue-500">
              {empresa.paginaWeb}
            </a>
          </p>
          <img src={empresa.imagen} alt={empresa.nombre} className="w-48 mt-2" />
        </div>
      )}
    </main>
  );
}
