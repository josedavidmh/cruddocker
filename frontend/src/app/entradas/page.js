"use client"
import { useEffect, useState } from "react"

const API = "http://localhost:5000/entradas"

export default function Entradas() {
  const [entradas, setEntradas] = useState([])
  const [editandoId, setEditandoId] = useState(null)
  const [form, setForm] = useState({
    entra_producto_id: "",
    entra_factura: "",
    entra_cantidad: "",
    entra_stand: "",
    entra_ubicacion: ""
  })

  useEffect(() => {
    cargar()
  }, [])

  const cargar = async () => {
    const res = await fetch(API)
    const data = await res.json()
    setEntradas(data)
  }

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

const guardar = async (e) => {
  e.preventDefault()

  const datos = {
    ...form,
    entra_producto_id: parseInt(form.entra_producto_id),
    entra_cantidad: parseInt(form.entra_cantidad)
  }

  if (editandoId) {
    await fetch(`${API}/${editandoId}`, {
      method: "PUT",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    })
  } else {
    await fetch(API, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(datos)
    })
  }

  setEditandoId(null)
  setForm({
    entra_producto_id: "",
    entra_factura: "",
    entra_cantidad: "",
    entra_stand: "",
    entra_ubicacion: ""
  })

  cargar()
}

  const editar = (entrada) => {
  setForm({
    entra_producto_id: entrada.producto_id,
    entra_factura: entrada.factura,
    entra_cantidad: entrada.cantidad,
    entra_stand: entrada.stand,
    entra_ubicacion: entrada.ubicacion
  })
  setEditandoId(entrada.id)
}

  const eliminar = async (id) => {
    await fetch(`${API}/${id}`, {
      method: "DELETE"
    })
    cargar() // recarga la lista
  }

  return (
    <div>
      <h2 className="text-xl font-bold mb-4">Entradas</h2>

      <form onSubmit={guardar} className="space-y-2 mb-6">
        <input name="entra_producto_id" value={form.entra_producto_id} placeholder="ID Producto" onChange={handleChange} className="border p-2 w-full" />
        <input name="entra_factura" value={form.entra_factura} value={form.entra_factura} placeholder="Factura" onChange={handleChange} className="border p-2 w-full" />
        <input name="entra_cantidad" value={form.entra_cantidad} placeholder="Cantidad" onChange={handleChange} className="border p-2 w-full" />
        <input name="entra_stand" value={form.entra_stand} placeholder="Stand" onChange={handleChange} className="border p-2 w-full" />
        <input name="entra_ubicacion" value={form.entra_ubicacion} placeholder="Ubicación" onChange={handleChange} className="border p-2 w-full" />
        <button className="bg-blue-600 hover:bg-blue-800 text-white px-5 p-2 text-sm cursor-pointer rounded">
            {editandoId ? "Actualizar" : "Guardar"}
        </button>
      </form>

       <ul>
        {entradas.map((e) => (
          <li key={e.id} className="border p-2 mb-2 flex justify-between">
            Producto: {e.producto_nombre} - Factura: {e.factura} - Cantidad: {e.cantidad} - Stand: {e.stand} - Ubicación: {e.ubicacion} - Fecha: {e.fecha} 
           <div className="flex gap-2">
            <button onClick={() => editar(e)}
                className="bg-yellow-500 hover:bg-yellow-600 text-white px-5 py-1 text-sm cursor-pointer rounded">
                Editar
            </button>
            
            <button
              onClick={() => eliminar(e.id)}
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