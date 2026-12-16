import assert from 'node:assert/strict';
import {KIDS_SETS,KIDS_LABS,childResult} from '../web-preview/kids-lab.js';
import {preset,orbit,setVelocity} from '../web-preview/gravity-physics.js';
assert.deepEqual(KIDS_SETS.flatMap(s=>s.items),[0,1,2,3]);
for(const [i,lab] of KIDS_LABS.entries()){assert.equal(lab.labels.length,3);assert.equal(lab.values.length,3);if(i<3){const [p,b]=preset(['orbit','escape','moon'][i]);for(const [j,v] of lab.values.entries()){setVelocity(b,p,v);assert.ok(childResult(orbit(b,p),i,j).length>0)}}}
assert.ok(childResult(null,0,0).includes('ลองใหม่'));
const [p,b]=preset('blackhole');setVelocity(b,p,1);const v=[...b.v];p.m=4;assert.equal(orbit(b,p).bound,false);p.m=20;assert.equal(orbit(b,p).bound,true);assert.deepEqual(b.v,v);
console.log('PASS kid sets, labels, repeatable observations and mass comparison');