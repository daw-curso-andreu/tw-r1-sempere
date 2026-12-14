import { useState } from 'react'

// Datos de ejemplo: cambia el nombre de la tienda y los enlaces aquí
const marca = 'NovaTech'
const enlaces = [
  { texto: 'Inicio', href: '#inicio' },
  { texto: 'Producto', href: '#producto' },
  { texto: 'Especificaciones', href: '#specs' },
  { texto: 'Opiniones', href: '#opiniones' },
]

function Header() {
  const [abierto, setAbierto] = useState(false)

  return (
    <header id="inicio" className="sticky top-0 z-50 bg-slate-900 text-white shadow-md">
      <nav
        className="mx-auto flex max-w-6xl items-center justify-between px-4 py-3 sm:px-6"
        aria-label="Principal"
      >
        {/* Logo */}
        <a
          href="#inicio"
          className="flex items-center gap-2 rounded text-xl font-bold tracking-tight transition duration-200 hover:text-indigo-300 focus:outline-none focus:ring-2 focus:ring-indigo-400"
        >
          <span
            aria-hidden="true"
            className="flex h-8 w-8 items-center justify-center rounded-lg bg-indigo-500 text-lg"
          >
            ⚡
          </span>
          {marca}
        </a>

        {/* Menú en pantallas medianas y grandes */}
        <ul className="hidden items-center gap-6 md:flex">
          {enlaces.map((enlace) => (
            <li key={enlace.href}>
              <a
                href={enlace.href}
                className="rounded px-1 py-1 text-sm font-medium text-slate-200 transition duration-200 hover:text-white hover:underline focus:outline-none focus:ring-2 focus:ring-indigo-400"
              >
                {enlace.texto}
              </a>
            </li>
          ))}
        </ul>

        {/* Botón hamburguesa (solo móvil) */}
        <button
          type="button"
          onClick={() => setAbierto(!abierto)}
          aria-label={abierto ? 'Cerrar menú' : 'Abrir menú'}
          aria-expanded={abierto}
          aria-controls="menu-movil"
          className="rounded p-2 transition duration-200 hover:bg-slate-700 focus:outline-none focus:ring-2 focus:ring-indigo-400 md:hidden"
        >
          <svg
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            viewBox="0 0 24 24"
            aria-hidden="true"
          >
            {abierto ? (
              <path d="M6 6l12 12M18 6L6 18" />
            ) : (
              <path d="M4 6h16M4 12h16M4 18h16" />
            )}
          </svg>
        </button>
      </nav>

      {/* Menú desplegable en móvil */}
      <ul
        id="menu-movil"
        className={`${abierto ? 'block' : 'hidden'} border-t border-slate-700 px-4 pb-3 md:hidden`}
      >
        {enlaces.map((enlace) => (
          <li key={enlace.href}>
            <a
              href={enlace.href}
              onClick={() => setAbierto(false)}
              className="block rounded px-2 py-2 text-slate-200 transition duration-200 hover:bg-slate-800 hover:text-white focus:outline-none focus:ring-2 focus:ring-indigo-400"
            >
              {enlace.texto}
            </a>
          </li>
        ))}
      </ul>
    </header>
  )
}

export default Header
