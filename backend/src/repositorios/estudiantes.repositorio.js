// Capa de persistencia: única capa que conoce SQL.

const COLUMNAS = `id, documento, nombre, apellido, grado, creado_en AS "creadoEn"`;

export function crearEstudiantesRepositorio(pool) {
  return {
    async listar({ grado } = {}) {
      if (grado !== undefined) {
        const { rows } = await pool.query(
          `SELECT ${COLUMNAS} FROM estudiantes WHERE grado = $1 ORDER BY apellido, nombre`,
          [grado]
        );
        return rows;
      }
      const { rows } = await pool.query(
        `SELECT ${COLUMNAS} FROM estudiantes ORDER BY apellido, nombre`
      );
      return rows;
    },

    async buscarPorId(id) {
      const { rows } = await pool.query(
        `SELECT ${COLUMNAS} FROM estudiantes WHERE id = $1`,
        [id]
      );
      return rows[0] ?? null;
    },

    async crear({ documento, nombre, apellido, grado }) {
      const { rows } = await pool.query(
        `INSERT INTO estudiantes (documento, nombre, apellido, grado)
         VALUES ($1, $2, $3, $4)
         RETURNING ${COLUMNAS}`,
        [documento, nombre, apellido, grado]
      );
      return rows[0];
    },

    async eliminar(id) {
      const { rowCount } = await pool.query("DELETE FROM estudiantes WHERE id = $1", [id]);
      return rowCount > 0;
    },

    async contarPorGrado() {
      const { rows } = await pool.query(
        `SELECT grado, COUNT(*)::int AS total FROM estudiantes GROUP BY grado ORDER BY grado`
      );
      return rows;
    },
  };
}
