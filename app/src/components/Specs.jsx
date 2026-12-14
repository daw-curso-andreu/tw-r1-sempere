// Datos de ejemplo: cambia las especificaciones aquí
const especificaciones = [
  { caracteristica: 'Tipo', valor: 'Circumaurales, cerrados' },
  { caracteristica: 'Conectividad', valor: 'Bluetooth 5.3 y cable jack 3,5 mm' },
  { caracteristica: 'Cancelación de ruido', valor: 'Activa híbrida (ANC)' },
  { caracteristica: 'Autonomía', valor: 'Hasta 40 horas (30 con ANC)' },
  { caracteristica: 'Carga', valor: 'USB-C, 10 min = 5 horas' },
  { caracteristica: 'Drivers', valor: 'Dinámicos de 40 mm' },
  { caracteristica: 'Respuesta de frecuencia', valor: '20 Hz – 20 kHz' },
  { caracteristica: 'Peso', valor: '250 g' },
]

function Specs() {
  return (
    <section id="specs" className="bg-slate-50 py-10">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <h2 className="mb-6 text-2xl font-bold text-slate-900">Especificaciones técnicas</h2>

        <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white shadow-sm">
          <table className="w-full text-left text-sm sm:text-base">
            <caption className="sr-only">Especificaciones técnicas de NovaTech Pulse</caption>
            <thead className="bg-slate-900 text-white">
              <tr>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
                  Característica
                </th>
                <th scope="col" className="px-4 py-3 font-semibold sm:px-6">
                  Detalle
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {especificaciones.map((fila) => (
                <tr key={fila.caracteristica} className="transition duration-200 odd:bg-white even:bg-slate-50 hover:bg-indigo-50">
                  <th scope="row" className="w-2/5 px-4 py-3 font-medium text-slate-900 sm:px-6">
                    {fila.caracteristica}
                  </th>
                  <td className="px-4 py-3 text-slate-700 sm:px-6">{fila.valor}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  )
}

export default Specs
