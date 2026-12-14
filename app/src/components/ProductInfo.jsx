import { useState } from 'react'

// Datos de ejemplo: cambia el producto, el precio y los colores aquí
const producto = {
  nombre: 'NovaTech Pulse',
  subtitulo: 'Auriculares inalámbricos con cancelación de ruido',
  precio: 129.9,
  valoracion: 4.5, // de 0 a 5
  numOpiniones: 238,
  descripcion:
    'Sonido nítido y graves profundos con hasta 40 horas de batería. La cancelación activa de ruido te aísla del entorno y el diseño plegable cabe en cualquier mochila.',
}

const colores = [
  { nombre: 'Negro grafito', clase: 'bg-slate-900' },
  { nombre: 'Blanco nube', clase: 'bg-slate-100' },
  { nombre: 'Azul océano', clase: 'bg-sky-600' },
  { nombre: 'Rosa coral', clase: 'bg-rose-400' },
]

function Estrellas({ valor }) {
  return (
    <span className="flex" role="img" aria-label={`Valoración: ${valor} de 5 estrellas`}>
      {[1, 2, 3, 4, 5].map((n) => (
        <svg
          key={n}
          viewBox="0 0 20 20"
          className={`h-5 w-5 ${valor >= n - 0.5 ? 'text-amber-400' : 'text-slate-300'}`}
          fill="currentColor"
          aria-hidden="true"
        >
          <path d="M10 1.5l2.6 5.3 5.9.9-4.3 4.1 1 5.8L10 14.8l-5.2 2.8 1-5.8L1.5 7.7l5.9-.9z" />
        </svg>
      ))}
    </span>
  )
}

function ProductInfo() {
  const [color, setColor] = useState(0)

  return (
    <div className="flex flex-col gap-5">
      <div>
        <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
          {producto.nombre}
        </h1>
        <p className="mt-1 text-slate-600">{producto.subtitulo}</p>
      </div>

      {/* Valoración */}
      <div className="flex items-center gap-2">
        <Estrellas valor={producto.valoracion} />
        <span className="text-sm text-slate-600">
          {producto.valoracion} ({producto.numOpiniones} opiniones)
        </span>
      </div>

      {/* Precio */}
      <p className="text-3xl font-semibold text-indigo-700">
        {producto.precio.toLocaleString('es-ES', { style: 'currency', currency: 'EUR' })}
      </p>

      <p className="leading-relaxed text-slate-700">{producto.descripcion}</p>

      {/* Selector de color */}
      <fieldset>
        <legend className="mb-2 text-sm font-medium text-slate-900">
          Color: <span className="font-normal text-slate-600">{colores[color].nombre}</span>
        </legend>
        <div className="flex flex-wrap gap-3">
          {colores.map((c, indice) => (
            <button
              key={c.nombre}
              type="button"
              onClick={() => setColor(indice)}
              aria-label={c.nombre}
              aria-pressed={indice === color}
              className={`h-10 w-10 rounded-full border border-slate-300 ring-offset-2 hover:scale-110 focus:outline-none focus:ring-2 focus:ring-indigo-500 ${c.clase} ${
                indice === color ? 'ring-2 ring-indigo-600' : ''
              }`}
            />
          ))}
        </div>
      </fieldset>

      {/* Botón de compra */}
      <button
        type="button"
        className="w-full rounded-lg bg-indigo-600 px-6 py-3 font-semibold text-white hover:bg-indigo-700 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 sm:w-auto sm:self-start"
      >
        Añadir al carrito
      </button>
    </div>
  )
}

export default ProductInfo
