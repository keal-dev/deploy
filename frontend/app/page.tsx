'use client'
import axios from "axios";
import { useState } from "react"

export default function Pagina() {
  const [nombre, setNombre] = useState("");
  const [telefono, setTelefono] = useState("");

  const guardarUsuario = async () => {
    const usuario = {
      nombre: nombre,
      telefono: telefono
    }

    try {
      const response = await axios.post(`${process.env.NEXT_PUBLIC_BACKEND_URL}/usuario`, usuario)
      alert("Usuario creado")
      setNombre("")
      setTelefono("")
    } catch (error) {

    }
  }

  return (
    <div className="min-h-screen bg-slate-50 flex flex-col items-center justify-center p-6">
      <div className="w-full max-w-md bg-white rounded-2xl shadow-sm border border-slate-200 p-8 space-y-6">
        <div className="space-y-1">
          <h1 className="text-xl font-semibold text-slate-900">Registro</h1>
          <p className="text-sm text-slate-500">Ingresa los datos de contacto</p>
        </div>

        <div className="space-y-4">
          <div className="space-y-1.5">
            <label htmlFor="nombre" className="block text-sm font-medium text-slate-700">
              Nombre
            </label>
            <input
              id="nombre"
              type="text"
              placeholder="Ej. Juan Pérez"
              value={nombre}
              onChange={(e) => { setNombre(e.target.value) }}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
            />
          </div>

          <div className="space-y-1.5">
            <label htmlFor="telefono" className="block text-sm font-medium text-slate-700">
              Teléfono
            </label>
            <input
              id="telefono"
              type="text"
              placeholder="Ej. 987 654 321"
              value={telefono}
              onChange={(e) => { setTelefono(e.target.value) }}
              className="w-full px-3.5 py-2.5 text-sm text-slate-900 bg-white border border-slate-300 rounded-lg placeholder:text-slate-400 focus:outline-none focus:ring-2 focus:ring-slate-900 focus:border-transparent transition"
            />
          </div>

          <div className="pt-2">
            <button
              onClick={() => { guardarUsuario() }}
              type="button"
              className="w-full bg-slate-900 hover:bg-slate-800 active:bg-slate-950 text-white font-medium text-sm py-2.5 px-4 rounded-lg transition cursor-pointer shadow-xs"
            >
              Guardar
            </button>
          </div>
        </div>
      </div>

      <div className="w-full max-w-md mt-6">
        {/* Contenedor inferior */}
      </div>
    </div>
  )
}