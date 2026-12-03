import { useEffect, useState } from "react";
import { api } from "../services/api.js";

// Consulta el estado de la API cada 15 segundos
export function useHealth() {
  const [salud, setSalud] = useState({ estado: "consultando" });

  useEffect(() => {
    let activo = true;

    async function consultar() {
      try {
        const datos = await api.salud();
        if (activo) setSalud(datos);
      } catch {
        if (activo) setSalud({ estado: "sin conexión" });
      }
    }

    consultar();
    const intervalo = setInterval(consultar, 15000);
    return () => {
      activo = false;
      clearInterval(intervalo);
    };
  }, []);

  return salud;
}
