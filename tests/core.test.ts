import test from "node:test"; import assert from "node:assert";
import {calculate,DEFAULTS,demoValues} from "../src/core.ts";
import {graficoSVG} from "../src/grafico.ts";
test("demo known value",()=>{ assert.ok(Math.abs(demoValues()[0]-(2.0404400914))<1e-6); });
test("validation",()=>{ assert.throws(()=>calculate([-99999,...DEFAULTS.slice(1)])); });
test("chart deterministic",()=>{ assert.equal(graficoSVG(),graficoSVG()); assert.ok(graficoSVG().includes("#a3e635")); });
