import assert from 'node:assert/strict';
import {CAMPAIGN,sampleTrajectory,feedback} from '../web-preview/campaign.js';
import {preset,orbit,setVelocity,step,recommendedStep} from '../web-preview/gravity-physics.js';
import {missionResult} from '../web-preview/experiment-tools.js';
assert.equal(CAMPAIGN.length,4);assert.equal(CAMPAIGN.reduce((a,b)=>a+b.points,0),700);
for(const level of CAMPAIGN){
 for(let i=0;i<3;i++){
 const bs=preset(level.mode),p=bs[0],b=bs[1];setVelocity(b,p,level.choices[i]);
 const path=sampleTrajectory(b,p);assert.ok(path.length>5);assert.ok(path.every(v=>v.every(Number.isFinite)));assert.equal(missionResult(level.mode,b,p),i===level.correct,level.mode+' option '+i);
 for(let j=0;j<100;j++)step(bs,recommendedStep(bs,level.mode==='moon'?.000005:.000025));
 assert.equal(missionResult(level.mode,bs.find(x=>x.id===b.id),bs.find(x=>x.id===p.id)),i===level.correct);
 }
}
assert.ok(feedback(null).length>0);console.log('PASS all 12 answer choices, finite predicted trajectories, four mission goals and scores');