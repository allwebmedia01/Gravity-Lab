import assert from 'node:assert/strict';
import {speedIndex,moveRate,buttonEdges} from '../web-preview/movement-speed.js';
assert.equal(speedIndex(-1),0);assert.equal(speedIndex(9),3);assert.equal(moveRate(1,true,false),8);assert.equal(moveRate(3,true,false),32);assert.equal(moveRate(0,false,true),.4);assert.equal(moveRate(3,false,true),3.2);assert.deepEqual(buttonEdges({faster:true},{faster:true,slower:true}),{faster:false,slower:true});assert.equal(buttonEdges({},{faster:true}).faster,true);console.log('Movement speed checks passed');
