import assert from "node:assert/strict";
import fs from "fs";
import test from "node:test";
import { resolveClinicalFigure } from "./clinicalFigures.ts";

test("figura de classificação conhecida é lida do diretório privado", () => {
  const found = resolveClinicalFigure("garden_cb.jpg");
  assert.ok(found);
  const header = fs.readFileSync(found.abs).subarray(0, 3);
  assert.equal(header[0], 0xff);
  assert.equal(header[1], 0xd8);
  assert.equal(found.contentType, "image/jpeg");
});

test("temp_0.jpg não é mais servido", () => {
  assert.equal(resolveClinicalFigure("temp_0.jpg"), null);
});

test("caminho fora da pasta de figuras é recusado", () => {
  assert.equal(resolveClinicalFigure("../clinical-figures/cl/garden_cb.jpg"), null);
  assert.equal(resolveClinicalFigure("..%2Fgarden_cb.jpg"), null);
  assert.equal(resolveClinicalFigure("garden_cb.jpg/../../package.json"), null);
  assert.equal(resolveClinicalFigure(""), null);
});
