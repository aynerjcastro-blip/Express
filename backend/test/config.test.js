import { describe, it } from "node:test";
import assert from "node:assert/strict";
import { mkdtempSync, writeFileSync } from "node:fs";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { cargarConfig } from "../src/config/config.js";

describe("cargarConfig", () => {
  const base = { DB_NAME: "colegio", DB_USER: "colegio", DB_PASSWORD: "clave" };

  it("usa valores por defecto para el puerto y el host", () => {
    const config = cargarConfig(base);
    assert.equal(config.puerto, 3000);
    assert.equal(config.db.host, "localhost");
  });

  it("lee la contraseña desde un archivo de secreto (DB_PASSWORD_FILE)", () => {
    const carpeta = mkdtempSync(join(tmpdir(), "secreto-"));
    const archivo = join(carpeta, "db_password");
    writeFileSync(archivo, "desde-archivo\n");

    const config = cargarConfig({ DB_NAME: "colegio", DB_USER: "colegio", DB_PASSWORD_FILE: archivo });
    assert.equal(config.db.password, "desde-archivo");
  });

  it("falla con un mensaje claro si falta una variable obligatoria", () => {
    assert.throws(() => cargarConfig({ DB_NAME: "colegio" }), /DB_USER/);
  });
});
