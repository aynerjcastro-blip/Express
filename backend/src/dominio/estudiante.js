// Reglas de negocio del estudiante. Funciones puras: fáciles de probar.

export const GRADO_MINIMO = 0;  // Transición
export const GRADO_MAXIMO = 11; // Undécimo

export function validarEstudiante(datos) {
  const errores = [];
  const texto = (valor) => (typeof valor === "string" ? valor.trim() : "");

  const documento = texto(datos?.documento);
  const nombre = texto(datos?.nombre);
  const apellido = texto(datos?.apellido);
  const grado = Number(datos?.grado);

  if (!/^\d{6,12}$/.test(documento)) {
    errores.push({ campo: "documento", mensaje: "El documento debe tener entre 6 y 12 dígitos" });
  }
  if (nombre.length < 2 || nombre.length > 80) {
    errores.push({ campo: "nombre", mensaje: "El nombre debe tener entre 2 y 80 caracteres" });
  }
  if (apellido.length < 2 || apellido.length > 80) {
    errores.push({ campo: "apellido", mensaje: "El apellido debe tener entre 2 y 80 caracteres" });
  }
  if (!Number.isInteger(grado) || grado < GRADO_MINIMO || grado > GRADO_MAXIMO) {
    errores.push({ campo: "grado", mensaje: `El grado debe ser un entero entre ${GRADO_MINIMO} y ${GRADO_MAXIMO}` });
  }

  return {
    valido: errores.length === 0,
    errores,
    estudiante: { documento, nombre, apellido, grado },
  };
}
