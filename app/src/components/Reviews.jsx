import Estrellas from './Estrellas'

// Datos de ejemplo: cambia las opiniones aquí
const opiniones = [
  {
    autor: 'Laura Martínez',
    fecha: '12 de noviembre de 2026',
    valoracion: 5,
    titulo: 'Cancelación de ruido espectacular',
    texto: 'Los uso cada día en el tren y no oigo nada del exterior. La batería dura una barbaridad.',
  },
  {
    autor: 'Carlos Ibáñez',
    fecha: '3 de diciembre de 2026',
    valoracion: 4,
    titulo: 'Muy buena relación calidad-precio',
    texto: 'El sonido es muy equilibrado y son cómodos incluso tras horas de uso. Echo en falta una funda más resistente.',
  },
  {
    autor: 'Marta Soler',
    fecha: '28 de octubre de 2026',
    valoracion: 4.5,
    titulo: 'Cumplen con creces',
    texto: 'La conexión Bluetooth es estable y la carga rápida me ha salvado más de una vez. Muy recomendables.',
  },
]

function Reviews() {
  return (
    <section id="opiniones" className="py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Opiniones de clientes</h2>

        <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {opiniones.map((opinion) => (
            <article
              key={opinion.autor}
              className="flex flex-col gap-3 rounded-xl border border-slate-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-md"
            >
              <Estrellas valor={opinion.valoracion} />
              <h3 className="font-semibold text-slate-900">{opinion.titulo}</h3>
              <p className="flex-1 text-slate-700">{opinion.texto}</p>
              <footer className="border-t border-slate-100 pt-3 text-sm text-slate-500">
                <span className="font-medium text-slate-700">{opinion.autor}</span> · {opinion.fecha}
              </footer>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Reviews
