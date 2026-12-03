import { useHealth } from "../../hooks/useHealth.js";

// Muestra la versión del frontend (fijada al construir la imagen)
// y el estado y la versión de la API (consultados en tiempo de ejecución)
export default function Footer() {
  const salud = useHealth();
  const ok = salud.estado === "ok";

  return (
    <footer className="mx-auto mt-10 flex max-w-6xl flex-wrap items-center justify-between gap-2 px-6 pb-8 text-xs text-slate-500">
      <span>Frontend v{import.meta.env.VITE_APP_VERSION ?? "dev"}</span>
      <span className="flex items-center gap-2">
        <span className={`inline-block h-2 w-2 rounded-full ${ok ? "bg-unicesar-verde" : "bg-red-500"}`} />
        API: {salud.estado}
        {salud.version && ` (v${salud.version})`}
        {salud.baseDeDatos && ` - base de datos ${salud.baseDeDatos}`}
      </span>
    </footer>
  );
}
