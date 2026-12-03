import { describe, it, before, after, mock } from "node:test";
import assert from "node:assert/strict";
import http from "node:http";
import { crearApp } from "../src/app.js";

describe("API HTTP (integración ligera, sin base de datos)", () => {
  let servidor;
  let base;
  let saludOk = true;

  before(async () => {
    const servicio = {
      listar: mock.fn(async () => [{ id: 1, nombre: "Ana" }]),
      estadisticas: mock.fn(async () => ({ total: 1, grados: 1, porGrado: [] })),
      obtener: mock.fn(async (id) => ({ id: Number(id) })),
      crear: mock.fn(async (datos) => ({ id: 7, ...datos })),
      eliminar: mock.fn(async () => {}),
    };
    const verificarSalud = async () => {
      if (!saludOk) throw new Error("sin base de datos");
    };
    servidor = http.createServer(crearApp({ servicio, verificarSalud, version: "1.2.3", registrar: false }));
    await new Promise((resolver) => servidor.listen(0, resolver));
    base = `http://localhost:${servidor.address().port}`;
  });

  after(() => {
    servidor.closeAllConnections();
    return new Promise((resolver) => servidor.close(resolver));
  });

  it("GET /api/salud responde 200 con la versión", async () => {
    const res = await fetch(`${base}/api/salud`);
    assert.equal(res.status, 200);
    assert.deepEqual(await res.json(), { estado: "ok", baseDeDatos: "conectada", version: "1.2.3" });
  });

  it("GET /api/salud responde 503 si la base de datos no responde", async () => {
    saludOk = false;
    const res = await fetch(`${base}/api/salud`);
    saludOk = true;
    assert.equal(res.status, 503);
  });

  it("POST /api/estudiantes responde 201 con la cabecera Location", async () => {
    const res = await fetch(`${base}/api/estudiantes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ nombre: "Ana" }),
    });
    assert.equal(res.status, 201);
    assert.equal(res.headers.get("location"), "/api/estudiantes/7");
  });

  it("responde 400 si el JSON está mal formado", async () => {
    const res = await fetch(`${base}/api/estudiantes`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: "{ mal",
    });
    assert.equal(res.status, 400);
    assert.equal((await res.json()).error.codigo, "JSON_INVALIDO");
  });

  it("responde 404 en rutas inexistentes", async () => {
    const res = await fetch(`${base}/api/no-existe`);
    assert.equal(res.status, 404);
  });
});
