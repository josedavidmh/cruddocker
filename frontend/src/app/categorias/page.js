"use client"
import { useEffect, useState } from "react"

//const API = "http://localhost:5000/categorias"
const API= process.env.NEXT_PUBLIC_API_URL + "/categorias"

export default function Categorias() {
  const [categorias, setCategorias] = useState([])
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState({
    nombre: "",
    descripcion: ""
  })

  useEffect(() => {
    cargar()
  }, [])

  const cargar = async () => {
    const res = await fetch(API)
    const data = await res.json()
    setCategorias(data)
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

const guardar = async (e) => {
  e.preventDefault()

  if (editandoId) {
    await fetch(`${API}/${editandoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
  }

  setEditandoId(null)
  setForm({ nombre: "", descripcion: "" })
  cargar()
}

  const editar = (categoria) => {
  setForm({
    nombre: categoria.nombre,
    descripcion: categoria.descripcion
  })
  setEditandoId(categoria.id)
}

  const eliminar = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" })
    cargar()
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Categorias</h2>

      <form onSubmit={guardar} className="space-y-2 mb-6">
        <input
          name="nombre"
          value={form.nombre}
          onChange={handleChange}
          placeholder="Nombre"
          className="border p-2 w-full"
        />

        <input name="descripcion"
          value={form.descripcion}
          onChange={handleChange}
          placeholder="Descripción"
          className="border p-2 w-full"/>

        <button className="bg-blue-600 hover:bg-blue-800 text-white px-5 p-2 text-sm cursor-pointer rounded">
            {editandoId ? "Actualizar" : "Guardar"}
        </button>
      </form>

      <ul>
        {categorias.map((c) => (
          <li
            key={c.id}
            className="border p-3 mb-2 flex justify-between">
            <div>
              <p className="font-bold">{c.nombre}</p>
              <p className="text-sm text-gray-600">{c.descripcion}</p>
            </div>
            <div className="flex gap-2">
            <button
                onClick={() => editar(c)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-1 text-sm cursor-pointer rounded">
                Editar
            </button>

            <button
              onClick={() => eliminar(c.id)}
              className="bg-red-500 hover:bg-red-700 text-white px-3 py-1 text-sm cursor-pointer rounded">
              Eliminar
            </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  )
}