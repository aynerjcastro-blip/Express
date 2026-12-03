import { useCallback, useEffect, useState } from "react";
import { api } from "../services/api.js";

// Hook personalizado: encapsula la comunicación con la API de estudiantes
export function useStudents() {
  const [grado, setGrado] = useState("");
  const [estudiantes, setEstudiantes] = useState([]);
  const [estadisticas, setEstadisticas] = useState({ total: 0, grados: 0, porGrado: [] });
  const [cargando, setCargando] = useState(true);
  const [error, setError] = useState(null);

  const recargar = useCallback(async () => {
    setCargando(true);
    setError(null);
    try {
      const [lista, stats] = await Promise.all([
        api.listarEstudiantes(grado),
        api.estadisticas(),
      ]);
      setEstudiantes(lista);
      setEstadisticas(stats);
    } catch (e) {
      setError(e.message);
    } finally {
      setCargando(false);
    }
  }, [grado]);

  useEffect(() => {
    recargar();
  }, [recargar]);

  async function crear(datos) {
    const creado = await api.crearEstudiante(datos); // los errores los maneja el formulario
    await recargar();
    return creado;
  }

  async function eliminar(id) {
    try {
      await api.eliminarEstudiante(id);
      await recargar();
    } catch (e) {
      setError(e.message);
    }
  }

  return { estudiantes, estadisticas, grado, setGrado, cargando, error, crear, eliminar };
}
