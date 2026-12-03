import { Header, StatsContainer, StudentForm, StudentList, Footer } from "./components";
import { useStudents } from "./hooks/useStudents.js";

export default function App() {
  const { estudiantes, estadisticas, grado, setGrado, cargando, error, crear, eliminar } = useStudents();

  return (
    <div className="min-h-screen">
      <Header />
      <main className="mx-auto max-w-6xl space-y-6 px-6 py-8">
        {error && (
          <div className="rounded-lg border-l-4 border-red-500 bg-red-50 px-4 py-3 text-sm text-red-700">
            No fue posible comunicarse con la API: {error}
          </div>
        )}
        <StatsContainer estadisticas={estadisticas} />
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          <div className="lg:col-span-1">
            <StudentForm onCrear={crear} />
          </div>
          <div className="lg:col-span-2">
            <StudentList
              estudiantes={estudiantes}
              grado={grado}
              onCambiarGrado={setGrado}
              onEliminar={eliminar}
              cargando={cargando}
            />
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
}
