"use client"
import { useEffect, useState } from "react"

//const API = "http://localhost:5000/products"
const API= process.env.NEXT_PUBLIC_API_URL + "/products"

export default function Productos() {
  const [productos, setProductos] = useState([])
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState({
    nombre: "",
    descripcion: "",
    precio: "",
    stock_min: "",
    categoria_id: ""
  })

  useEffect(() => {
    cargarProductos()
  }, [])

  const cargarProductos = async () => {
    const res = await fetch(API)
    const data = await res.json()
    setProductos(data)
  }

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    })
  }

const handleSubmit = async (e) => {
  e.preventDefault()

  const datos = {
    ...form,
    precio: parseFloat(form.precio),
    stock_min: parseInt(form.stock_min),
    categoria_id: parseInt(form.categoria_id)
  }

  if (editandoId) {
    // UPDATE
    await fetch(`${API}/${editandoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    })
  } else {
    // CREATE
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    })
  }

  setEditandoId(null)
  setForm({
    nombre: "",
    descripcion: "",
    precio: "",
    stock_min: "",
    categoria_id: ""
  })

  cargarProductos()
}

  const editar = (producto) => {
  setForm({
    nombre: producto.nombre,
    descripcion: producto.descripcion,
    precio: producto.precio,
    stock_min: producto.stock_min,
    categoria_id: producto.categoria_id
  })
  setEditandoId(producto.id)
}

  const eliminar = async (id) => {
    await fetch(`${API}/${id}`, { method: "DELETE" })
    cargarProductos()
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Productos</h2>

      <form onSubmit={handleSubmit} className="space-y-2 mb-6">
    <input name="nombre"
        value={form.nombre}
        onChange={handleChange}
        placeholder="Nombre"
        className="border p-2 w-full"/>

    <input name="descripcion"
        value={form.descripcion}
        onChange={handleChange}
        placeholder="Descripción"
        className="border p-2 w-full"/>

    <input name="precio"
        value={form.precio}
        onChange={handleChange}
        placeholder="Precio"
        className="border p-2 w-full"/>

    <input name="stock_min"
        value={form.stock_min}
        onChange={handleChange}
        placeholder="Stock mínimo"
        className="border p-2 w-full"/>

    <input name="categoria_id"
        value={form.categoria_id}
        onChange={handleChange}
        placeholder="ID Categoria"
        className="border p-2 w-full"/>

    <button className="bg-blue-600 hover:bg-blue-800 text-white px-5 p-2 text-sm cursor-pointer rounded">
        {editandoId ? "Actualizar" : "Guardar"}
    </button>
    </form>

      <ul>
        {productos.map((p) => (
          <li key={p.id} className="border p-2 mb-2 flex justify-between">
            <span>{p.nombre} - {p.descripcion} - ${p.precio} - {p.categoria_nombre}</span>
            <div className="flex gap-2">
            <button
            onClick={() => editar(p)}
            className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-1 text-sm cursor-pointer rounded">
            Editar
            </button>
            <button
            onClick={() => eliminar(p.id)}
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