// Cliente HTTP de la API.
// Las rutas son relativas (/api/...): el mismo código funciona con el proxy
// de Vite en desarrollo y con el proxy de Nginx en producción, sin CORS.

const BASE = "/api";

async function solicitar(ruta, opciones = {}) {
  const respuesta = await fetch(`${BASE}${ruta}`, {
    headers: { "Content-Type": "application/json" },
    ...opciones,
  });

  if (respuesta.status === 204) return null;

  const cuerpo = await respuesta.json().catch(() => null);
  if (!respuesta.ok) {
    const error = new Error(cuerpo?.error?.mensaje ?? `Error HTTP ${respuesta.status}`);
    error.status = respuesta.status;
    error.detalles = cuerpo?.error?.detalles ?? [];
    throw error;
  }
  return cuerpo;
}

export const api = {
  salud: () => solicitar("/salud"),
  listarEstudiantes: (grado) =>
    solicitar(grado === "" || grado === undefined ? "/estudiantes" : `/estudiantes?grado=${grado}`),
  estadisticas: () => solicitar("/estudiantes/estadisticas"),
  crearEstudiante: (datos) =>
    solicitar("/estudiantes", { method: "POST", body: JSON.stringify(datos) }),
  eliminarEstudiante: (id) => solicitar(`/estudiantes/${id}`, { method: "DELETE" }),
};
