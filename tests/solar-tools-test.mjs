import assert from 'node:assert/strict';
import {createSolarExperiment,displayPosition,objectKey,objectType} from '../web-preview/solar-experiment.js';
import {norm,sub,orbit} from '../web-preview/gravity-physics.js';
const s=createSolarExperiment(.12);
for(const id of ['extra-planet','extra-star','extra-blackhole']){assert.ok(s.spawn(id));assert.equal(s.spawn(id),false);assert.equal(objectKey(s.find(id)),id);assert.ok(displayPosition(s.find(id),s.bodies()).every(Number.isFinite))}
assert.equal(s.bodies().length,13);assert.ok(s.find('earth'));assert.ok(s.find('sun'));assert.equal(objectType('extra-blackhole'),'blackhole');assert.ok(s.mass('extra-blackhole',2));assert.equal(s.info('extra-blackhole').mass,2);assert.ok(s.undo());assert.equal(s.info('extra-blackhole').mass,1);
assert.equal(s.launch('sun',[1,0,0],1),false);assert.equal(s.launch('earth',[0,0,0],1),false);assert.ok(s.launch('earth',[0,1,0],1.5));assert.ok(s.info('earth').ratio>1.49);assert.equal(s.info('earth').bound,false);assert.ok(s.undo());assert.ok(s.info('earth').ratio<1.01);
const a=createSolarExperiment(),b=createSolarExperiment();a.advance(.001,()=>false,.25);b.advance(.001,()=>false,4);assert.ok(b.time()>a.time()*10);s.reset();assert.equal(s.bodies().length,10);assert.equal(s.find('extra-star'),undefined);console.log('Solar tools: unique spawn IDs, mass, directional launch, rate, undo and reset passed');
