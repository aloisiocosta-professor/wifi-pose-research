import test from 'node:test';
import assert from 'node:assert/strict';
import {capabilities,session} from '../web/core.js';
test('absence of browser APIs is handled without physical claims',()=>{
 const rows=capabilities({}); assert.ok(rows.every(r=>!r.available));
 const s=session(rows,'empty',false); assert.equal(s.csiCollected,false); assert.equal(s.poseEstimated,false);
});
test('USB feature detection does not request permissions',()=>{
 const rows=capabilities({navigator:{usb:{requestDevice(){throw Error('must not execute');}}}});
 assert.equal(rows.find(r=>r.id==='webUSB').available,true);
});
test('export minimizes data and records provenance',()=>{
 const s=session(capabilities({navigator:{userAgent:'private',connection:{ssid:'private'}}}),'moving',true,new Date('2026-12-21T12:00:00Z'));
 assert.equal(s.conditionSource,'manual');assert.equal(s.source,'browser-capability-diagnostic');
 assert.ok(!JSON.stringify(s).includes('private'));assert.equal(s.createdAt,'2026-12-21T12:00:00.000Z');
});
test('invalid conditions and missing diagnostic are rejected',()=>{
 assert.throws(()=>session([], 'empty',false));
 assert.throws(()=>session(capabilities({}),'<script>',false));
});
