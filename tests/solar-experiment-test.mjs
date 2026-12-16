import assert from 'node:assert/strict';
import {createSolarExperiment,experimentBodies,displayPosition,displayDistance} from '../web-preview/solar-experiment.js';
import {norm,sub,accelerations} from '../web-preview/gravity-physics.js';
import {PLANETS,overviewPosition} from '../web-preview/solar-overview-data.js';
const s=createSolarExperiment(.42),bs=s.bodies();assert.equal(bs.length,10);
for(const p of PLANETS){const b=bs.find(x=>x.type===p.id);assert.ok(norm(sub(displayPosition(b,bs),overviewPosition(p,.42)))<1e-8)}
assert.ok(displayDistance(1)<displayDistance(2));const e=bs.find(b=>b.type==='earth'),i=bs.indexOf(e),a0=norm(accelerations(bs)[i]);assert.ok(s.mass('sun',2));assert.ok(norm(accelerations(bs)[i])>a0*1.9);assert.equal(s.info('sun').mass,2);assert.ok(s.undo());assert.equal(s.info('sun').mass,1);
assert.ok(s.speed('earth',0));assert.ok(s.info('earth').ratio<1e-8);const r0=norm(sub(s.find('earth').p,s.find('sun').p));for(let i=0;i<40;i++)s.advance(.016);assert.ok(norm(sub(s.find('earth').p,s.find('sun').p))<r0);for(let i=0;i<80&&s.find('earth');i++)s.advance(.016);assert.equal(s.find('earth'),undefined);assert.ok(s.events().some(e=>e.includes('โลก')));assert.ok(s.undo());assert.ok(s.find('earth'));assert.ok(s.info('earth').ratio>.99);
assert.ok(s.speed('earth',1.5));assert.equal(s.info('earth').bound,false);assert.ok(s.asteroid());assert.equal(s.bodies().length,11);assert.equal(s.asteroid(),false);assert.ok(s.undo());assert.equal(s.bodies().length,10);s.reset();assert.equal(s.time(),0);assert.equal(s.canUndo(),false);assert.equal(s.info('sun').mass,1);assert.ok(s.bodies().every(b=>b.p.every(Number.isFinite)));
console.log('Solar experiment: initial mapping, mass, speed, escape, asteroid, undo and reset passed');
