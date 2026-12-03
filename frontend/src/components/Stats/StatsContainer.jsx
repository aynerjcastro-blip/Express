import StatCard from "./StatCard.jsx";

export default function StatsContainer({ estadisticas }) {
  const gradoMayor = estadisticas.porGrado.reduce(
    (mayor, fila) => (fila.total > (mayor?.total ?? 0) ? fila : mayor),
    null
  );

  return (
    <section className="grid grid-cols-1 gap-4 md:grid-cols-3">
      <StatCard titulo="Estudiantes" valor={estadisticas.total} descripcion="Registrados en la base de datos" />
      <StatCard titulo="Grados con estudiantes" valor={estadisticas.grados} descripcion="De transición (0) a undécimo (11)" />
      <StatCard
        titulo="Grado con más estudiantes"
        valor={gradoMayor ? `${gradoMayor.grado}°` : "-"}
        descripcion={gradoMayor ? `${gradoMayor.total} estudiantes` : "Sin datos"}
      />
    </section>
  );
}
