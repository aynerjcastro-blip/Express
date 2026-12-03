export default function Header() {
  return (
    <header className="bg-gradient-to-r from-unicesar-oscuro to-unicesar-azul text-white">
      <div className="mx-auto max-w-6xl px-6 py-8">
        <p className="text-xs uppercase tracking-widest text-white/80">
          Sistema de Administración de un Colegio
        </p>
        <h1 className="mt-1 text-3xl font-bold">Gestión de Estudiantes</h1>
        <p className="mt-2 max-w-2xl text-white/90">
          Aplicación de práctica contenerizada: React + Nginx, API Express y PostgreSQL.
        </p>
      </div>
    </header>
  );
}
