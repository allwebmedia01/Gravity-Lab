import {G,AU_KM,norm,sub,circular,orbit} from './gravity-physics.js';
// A teaching visualization of Newtonian potential, not spacetime curvature.
export function fieldHeight(x,z,bs,scale,referenceMass=1){let u=0;const max=Math.max(referenceMass,1e-15);for(const b of bs){const d=Math.hypot(x-b.p[0]*scale,z-b.p[2]*scale);u+=(b.m/max)/Math.sqrt(d*d+.28*.28)}return -.55-Math.min(1.55,.55*Math.log1p(u*2.4))}
export function launchVelocity(b,p,direction,ratio){const n=norm(direction);if(n<1e-10||!p)return [...b.v];const v=circular(b,p,Math.max(1e-12,norm(sub(b.p,p.p))))*Math.max(0,Math.min(2.3,ratio));return direction.map((x,i)=>p.v[i]+x/n*v)}
export const MISSIONS={orbit:{goal:'วงโคจรเกือบกลม',points:100,ok:o=>o.bound&&o.ecc<.15},escape:{goal:'หลุดพ้นแรงดึงดูด',points:150,ok:o=>!o.bound},moon:{goal:'รักษาวงโคจรดวงจันทร์',points:200,ok:o=>o.bound&&o.ecc<.10},blackhole:{goal:'โคจรรอบวัตถุมวลสูง',points:250,ok:o=>o.bound&&o.ecc<.08}};
export function missionResult(mode,b,p){return !!(MISSIONS[mode]&&b&&p&&b!==p&&MISSIONS[mode].ok(orbit(b,p)))}
export function schwarzschildAU(m){return 2.95325008*m/AU_KM}
