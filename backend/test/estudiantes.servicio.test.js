import { describe, it, beforeEach, mock } from "node:test";
import assert from "node:assert/strict";
import { crearEstudiantesServicio } from "../src/servicios/estudiantes.servicio.js";

function crearRepositorioFalso(overrides = {}) {
  return {
    listar: mock.fn(async () => []),
    buscarPorId: mock.fn(async () => null),
    crear: mock.fn(async (datos) => ({ id: 1, ...datos })),
    eliminar: mock.fn(async () => true),
    contarPorGrado: mock.fn(async () => [
      { grado: 1, total: 3 },
      { grado: 5, total: 2 },
    ]),
    ...overrides,
  };
}

describe("estudiantesServicio", () => {
  let repositorio;
  let servicio;

  beforeEach(() => {
    repositorio = crearRepositorioFalso();
    servicio = crearEstudiantesServicio({ repositorio });
  });

  it("crea un estudiante válido", async () => {
    const creado = await servicio.crear({
      documento: "1065123456", nombre: "Ana", apellido: "Pérez", grado: "5",
    });
    assert.equal(creado.id, 1);
    assert.equal(repositorio.crear.mock.calls[0].arguments[0].grado, 5);
  });

  it("responde 422 y no guarda si los datos son inválidos", async () => {
    await assert.rejects(servicio.crear({ nombre: "A" }), { status: 422, codigo: "DATOS_INVALIDOS" });
    assert.equal(repositorio.crear.mock.callCount(), 0);
  });

  it("traduce el documento duplicado de PostgreSQL a 409", async () => {
    repositorio.crear = mock.fn(async () => {
      throw Object.assign(new Error("duplicate key"), { code: "23505" });
    });
    await assert.rejects(
      servicio.crear({ documento: "1065123456", nombre: "Ana", apellido: "Pérez", grado: 5 }),
      { status: 409, codigo: "DOCUMENTO_DUPLICADO" }
    );
  });

  it("responde 404 si el estudiante no existe", async () => {
    await assert.rejects(servicio.obtener("99"), { status: 404 });
  });

  it("responde 400 si el id no es un entero positivo", async () => {
    await assert.rejects(servicio.eliminar("abc"), { status: 400, codigo: "ID_INVALIDO" });
  });

  it("filtra por grado y valida el rango", async () => {
    await servicio.listar({ grado: "3" });
    assert.deepEqual(repositorio.listar.mock.calls[0].arguments[0], { grado: 3 });
    await assert.rejects(servicio.listar({ grado: "15" }), { status: 400 });
  });

  it("calcula las estadísticas a partir del conteo por grado", async () => {
    const resultado = await servicio.estadisticas();
    assert.equal(resultado.total, 5);
    assert.equal(resultado.grados, 2);
  });
});
