const GRADOS = Array.from({ length: 12 }, (_, i) => i);

export default function StudentList({ estudiantes, grado, onCambiarGrado, onEliminar, cargando }) {
  return (
    <section className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h2 className="text-lg font-semibold text-unicesar-oscuro">Estudiantes</h2>
        <label className="text-sm text-slate-600">
          Filtrar por grado{" "}
          <select
            value={grado}
            onChange={(e) => onCambiarGrado(e.target.value)}
            className="ml-2 rounded-lg border border-slate-300 px-2 py-1"
          >
            <option value="">Todos</option>
            {GRADOS.map((g) => (
              <option key={g} value={g}>{g}</option>
            ))}
          </select>
        </label>
      </div>

      <div className="mt-4 overflow-x-auto">
        <table className="w-full text-left text-sm">
          <thead>
            <tr className="bg-unicesar-oscuro text-white">
              <th className="px-3 py-2">Documento</th>
              <th className="px-3 py-2">Apellido</th>
              <th className="px-3 py-2">Nombre</th>
              <th className="px-3 py-2">Grado</th>
              <th className="px-3 py-2" />
            </tr>
          </thead>
          <tbody>
            {estudiantes.map((e) => (
              <tr key={e.id} className="border-b border-slate-100 hover:bg-slate-50">
                <td className="px-3 py-2 font-mono">{e.documento}</td>
                <td className="px-3 py-2">{e.apellido}</td>
                <td className="px-3 py-2">{e.nombre}</td>
                <td className="px-3 py-2">{e.grado}</td>
                <td className="px-3 py-2 text-right">
                  <button
                    onClick={() => onEliminar(e.id)}
                    className="rounded-md px-2 py-1 text-red-600 hover:bg-red-50"
                  >
                    Eliminar
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
        {!cargando && estudiantes.length === 0 && (
          <p className="py-6 text-center text-slate-500">No hay estudiantes para mostrar.</p>
        )}
        {cargando && <p className="py-6 text-center text-slate-500">Cargando...</p>}
      </div>
    </section>
  );
}
