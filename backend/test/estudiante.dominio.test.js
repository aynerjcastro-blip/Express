import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { validarEstudiante } from "../src/dominio/estudiante.js";

describe("validarEstudiante", () => {
  const valido = { documento: "1065123456", nombre: "Ana", apellido: "Pérez", grado: 5 };

  it("acepta un estudiante válido y limpia los espacios", () => {
    const resultado = validarEstudiante({ ...valido, nombre: "  Ana  " });
    assert.equal(resultado.valido, true);
    assert.equal(resultado.estudiante.nombre, "Ana");
  });

  it("acepta los grados extremos 0 y 11", () => {
    assert.equal(validarEstudiante({ ...valido, grado: 0 }).valido, true);
    assert.equal(validarEstudiante({ ...valido, grado: 11 }).valido, true);
  });

  it("rechaza un grado fuera del rango", () => {
    const resultado = validarEstudiante({ ...valido, grado: 10 });
    assert.equal(resultado.valido, false);
    assert.deepEqual(resultado.errores.map((e) => e.campo), ["grado"]);
  });

  it("rechaza un documento con letras", () => {
    const resultado = validarEstudiante({ ...valido, documento: "10A512" });
    assert.deepEqual(resultado.errores.map((e) => e.campo), ["documento"]);
  });

  it("informa todos los campos con error a la vez", () => {
    const resultado = validarEstudiante({});
    assert.deepEqual(
      resultado.errores.map((e) => e.campo),
      ["documento", "nombre", "apellido", "grado"]
    );
  });
});
