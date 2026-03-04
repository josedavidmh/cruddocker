import "./globals.css"
import Link from "next/link"

export default function RootLayout({ children }) {
  return (
    <html>
      <body className="bg-gray-100">
        <nav className="bg-blue-600 p-4 text-white flex gap-6">
          <Link href="/">Inicio</Link>
          <Link href="/productos">Productos</Link>
          <Link href="/categorias">Categorias</Link>
          <Link href="/entradas">Entradas</Link>
        </nav>

        <main className="p-6">
          {children}
        </main>
      </body>
    </html>
  )
}