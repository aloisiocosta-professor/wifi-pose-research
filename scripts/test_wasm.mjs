import {readFile} from 'node:fs/promises';
import assert from 'node:assert/strict';
const {instance}=await WebAssembly.instantiate(await readFile('web/stats.wasm'));
const e=instance.exports,p=e.__heap_base.value;
new Float64Array(e.memory.buffer,p,3).set([10,20,30]);
assert.equal(e.sample_mean(p,3),20);
assert.ok(Math.abs(e.population_variance(p,3)-200/3)<1e-10);
console.log('WASM mathematical kernel validated; no CSI/pose claim.');
