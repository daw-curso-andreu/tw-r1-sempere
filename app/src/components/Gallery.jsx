import { useState } from 'react'

// Datos de ejemplo: imágenes SVG de relleno en public/images
const imagenes = [
  { src: '/images/auriculares-1.svg', alt: 'Auriculares NovaTech Pulse, vista frontal' },
  { src: '/images/auriculares-2.svg', alt: 'Auriculares NovaTech Pulse, vista lateral' },
  { src: '/images/auriculares-3.svg', alt: 'Auriculares NovaTech Pulse, batería y carga' },
  { src: '/images/auriculares-4.svg', alt: 'Auriculares NovaTech Pulse en su estuche' },
]

function Gallery() {
  const [seleccionada, setSeleccionada] = useState(0)

  return (
    <div className="flex flex-col gap-4">
      {/* Imagen principal */}
      <img
        src={imagenes[seleccionada].src}
        alt={imagenes[seleccionada].alt}
        className="aspect-4/3 w-full rounded-2xl object-cover shadow-lg"
      />

      {/* Miniaturas */}
      <ul className="grid grid-cols-4 gap-2 sm:gap-4">
        {imagenes.map((imagen, indice) => (
          <li key={imagen.src}>
            <button
              type="button"
              onClick={() => setSeleccionada(indice)}
              aria-label={`Ver imagen ${indice + 1}`}
              aria-pressed={indice === seleccionada}
              className={`block w-full overflow-hidden rounded-lg border-2 transition duration-200 hover:border-indigo-400 focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 ${
                indice === seleccionada ? 'border-indigo-600' : 'border-transparent opacity-70 hover:opacity-100'
              }`}
            >
              <img src={imagen.src} alt="" className="aspect-4/3 w-full object-cover" />
            </button>
          </li>
        ))}
      </ul>
    </div>
  )
}

export default Gallery
