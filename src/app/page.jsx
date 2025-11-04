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
    <main className="min-h-screen p-4 sm:p-8 flex flex-col items-center">
      <h1 className="text-white text-2xl sm:text-3xl font-bold mb-6 text-center">
        Directorio de Software
      </h1>

      <form
        onSubmit={(e) => {
          e.preventDefault();
          buscar();
        }}
        className="text-white flex flex-col sm:flex-row gap-3 sm:gap-2 mb-6 w-full sm:w-auto justify-center"
      >
        <input
          type="text"
          value={nombre}
          onChange={(e) => setNombre(e.target.value)}
          placeholder="Escribe el nombre"
          className="text-white border p-2 rounded w-full sm:w-64 bg-transparent"
        />

        <button
          type="submit"
          className="bg-black text-white px-4 py-2 rounded w-full sm:w-auto"
        >
          Buscar
        </button>
      </form>

      {mensaje && <p className="text-white mb-4 text-center">{mensaje}</p>}

      {empresa && (
        <div className="bg-slate-900 border border-white p-4 rounded shadow w-full sm:w-fit max-w-md sm:max-w-lg text-center sm:text-left">
          <h2 className="text-white text-xl font-semibold">{empresa.nombre}</h2>

          <hr className="text-white/60 my-2 mx-1" />

          <p className="text-white">{empresa.descripcion}</p>
          <p className="text-white">
            <b>Correo:</b> {empresa.correo}
          </p>
          <p className="text-white">
            <b>Teléfono:</b> {empresa.telefono}
          </p>
          <p>
            <b className="text-white">Web:</b>{" "}
            <a
              href={empresa.paginaWeb}
              target="_blank"
              rel="noopener noreferrer"
              className="text-blue-500 break-words"
            >
              {empresa.paginaWeb}
            </a>
          </p>
          {empresa.imagen && (
            <img
              src={empresa.imagen}
              alt={empresa.nombre}
              className="p-2 w-40 sm:w-48 mt-4 mx-auto sm:mx-0"
            />
          )}
        </div>
      )}
    </main>
  );
}
