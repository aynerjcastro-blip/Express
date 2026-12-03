import { useState } from "react";

const VACIO = { documento: "", nombre: "", apellido: "", grado: "" };
const GRADOS = Array.from({ length: 12 }, (_, i) => i);

export default function StudentForm({ onCrear }) {
  const [datos, setDatos] = useState(VACIO);
  const [errores, setErrores] = useState({});
  const [mensaje, setMensaje] = useState(null);
  const [enviando, setEnviando] = useState(false);

  function cambiar(evento) {
    const { name, value } = evento.target;
    setDatos({ ...datos, [name]: value });
    setErrores({ ...errores, [name]: undefined });
  }

  async function enviar(evento) {
    evento.preventDefault();
    setEnviando(true);
    setMensaje(null);
    try {
      const creado = await onCrear({ ...datos, grado: Number(datos.grado) });
      setDatos(VACIO);
      setErrores({});
      setMensaje({ tipo: "ok", texto: `Estudiante ${creado.nombre} ${creado.apellido} registrado` });
    } catch (error) {
      // La API devuelve los errores por campo en "detalles"
      const porCampo = Object.fromEntries((error.detalles ?? []).map((d) => [d.campo, d.mensaje]));
      setErrores(porCampo);
      setMensaje({ tipo: "error", texto: error.message });
    } finally {
      setEnviando(false);
    }
  }

  const campo = "mt-1 w-full rounded-lg border border-slate-300 px-3 py-2 focus:border-unicesar-azul focus:outline-none focus:ring-2 focus:ring-unicesar-azul/30";

  return (
    <form onSubmit={enviar} className="rounded-xl border border-slate-200 bg-white p-6 shadow-sm">
      <h2 className="text-lg font-semibold text-unicesar-oscuro">Registrar estudiante</h2>

      <div className="mt-4 space-y-4">
        {[
          { name: "documento", label: "Documento", placeholder: "1065123456" },
          { name: "nombre", label: "Nombre", placeholder: "Ana" },
          { name: "apellido", label: "Apellido", placeholder: "Pérez" },
        ].map(({ name, label, placeholder }) => (
          <label key={name} className="block text-sm font-medium text-slate-700">
            {label}
            <input name={name} value={datos[name]} onChange={cambiar} placeholder={placeholder} className={campo} required />
            {errores[name] && <span className="mt-1 block text-xs text-red-600">{errores[name]}</span>}
          </label>
        ))}

        <label className="block text-sm font-medium text-slate-700">
          Grado
          <select name="grado" value={datos.grado} onChange={cambiar} className={campo} required>
            <option value="">Seleccione...</option>
            {GRADOS.map((g) => (
              <option key={g} value={g}>{g === 0 ? "Transición (0)" : `${g}°`}</option>
            ))}
          </select>
          {errores.grado && <span className="mt-1 block text-xs text-red-600">{errores.grado}</span>}
        </label>
      </div>

      <button
        type="submit"
        disabled={enviando}
        className="mt-6 w-full rounded-lg bg-unicesar-verde px-4 py-2 font-semibold text-white transition hover:brightness-95 disabled:opacity-60"
      >
        {enviando ? "Guardando..." : "Guardar"}
      </button>

      {mensaje && (
        <p className={`mt-3 text-sm ${mensaje.tipo === "ok" ? "text-green-700" : "text-red-600"}`}>
          {mensaje.texto}
        </p>
      )}
    </form>
  );
}
