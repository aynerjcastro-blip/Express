import { HttpError } from "../errores/HttpError.js";
import { validarEstudiante, GRADO_MINIMO, GRADO_MAXIMO } from "../dominio/estudiante.js";

// Código de PostgreSQL para violación de restricción UNIQUE
const VIOLACION_UNICA = "23505";

function convertirId(valor) {
  const id = Number(valor);
  if (!Number.isInteger(id) || id <= 0) {
    throw new HttpError(400, "ID_INVALIDO", "El identificador debe ser un entero positivo");
  }
  return id;
}

// Las dependencias llegan por parámetro (inyección de dependencias):
// en las pruebas se pasa un repositorio falso, en producción el de PostgreSQL.
export function crearEstudiantesServicio({ repositorio }) {
  return {
    async listar({ grado } = {}) {
      if (grado === undefined || grado === "") {
        return repositorio.listar();
      }
      const numero = Number(grado);
      if (!Number.isInteger(numero) || numero < GRADO_MINIMO || numero > GRADO_MAXIMO) {
        throw new HttpError(400, "GRADO_INVALIDO", `El grado debe estar entre ${GRADO_MINIMO} y ${GRADO_MAXIMO}`);
      }
      return repositorio.listar({ grado: numero });
    },

    async obtener(idTexto) {
      const estudiante = await repositorio.buscarPorId(convertirId(idTexto));
      if (!estudiante) {
        throw new HttpError(404, "ESTUDIANTE_NO_ENCONTRADO", "No existe un estudiante con ese id");
      }
      return estudiante;
    },

    async crear(datos) {
      const { valido, errores, estudiante } = validarEstudiante(datos);
      if (!valido) {
        throw new HttpError(422, "DATOS_INVALIDOS", "Los datos del estudiante no son válidos", errores);
      }
      try {
        return await repositorio.crear(estudiante);
      } catch (error) {
        if (error.code === VIOLACION_UNICA) {
          throw new HttpError(409, "DOCUMENTO_DUPLICADO", "Ya existe un estudiante con ese documento");
        }
        throw error;
      }
    },

    async eliminar(idTexto) {
      const eliminado = await repositorio.eliminar(convertirId(idTexto));
      if (!eliminado) {
        throw new HttpError(404, "ESTUDIANTE_NO_ENCONTRADO", "No existe un estudiante con ese id");
      }
    },

    async estadisticas() {
      const porGrado = await repositorio.contarPorGrado();
      const total = porGrado.reduce((suma, fila) => suma + fila.total, 0);
      return { total, grados: porGrado.length, porGrado };
    },
  };
}
