export default function StatCard({ titulo, valor, descripcion }) {
  return (
    <div className="rounded-xl border border-slate-200 border-l-4 border-l-unicesar-verde bg-white p-5 shadow-sm">
      <p className="text-sm font-medium text-slate-500">{titulo}</p>
      <p className="mt-1 text-3xl font-bold text-unicesar-oscuro">{valor}</p>
      {descripcion && <p className="mt-1 text-xs text-slate-500">{descripcion}</p>}
    </div>
  );
}
