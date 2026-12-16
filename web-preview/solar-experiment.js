import {G,TYPES,body,center,circular,norm,sub,step,recommendedStep,orbit,AU_KM} from './gravity-physics.js';
import {launchVelocity,schwarzschildAU} from './experiment-tools.js';
import {PLANETS} from './solar-overview-data.js';
export const SPAWN_TYPES=Object.freeze({'extra-planet':'earth','extra-star':'sun','extra-blackhole':'blackhole'});
export const objectKey=b=>b.key||b.type;
export const objectType=id=>SPAWN_TYPES[id]||id;
const clone=x=>structuredClone(x);
const clamp=(x,a,b)=>Math.max(a,Math.min(b,x));
// Initialize at the visible overview phases, then integrate in AU, years, solar masses.
export function experimentBodies(years=0){
 const sun=body('sun'),bs=[sun];
 for(const p of PLANETS){const a=p.phase+2*Math.PI*years/p.period,r=p.au,v=Math.sqrt(G*(sun.m+TYPES[p.id][1])/r);bs.push(body(p.id,[r*Math.cos(a),0,r*Math.sin(a)],[-v*Math.sin(a),0,v*Math.cos(a)]))}
 const e=bs.find(b=>b.type==='earth'),a=2*Math.PI*years/.0748,d=.0025696,m=body('moon',[e.p[0]+d*Math.cos(a),0,e.p[2]+d*Math.sin(a)]),v=circular(e,m,d);m.v=[e.v[0]-v*Math.sin(a),e.v[1],e.v[2]+v*Math.cos(a)];bs.push(m);return center(bs)
}
export function displayDistance(r){
 if(r<=PLANETS[0].au)return Math.max(0,r)/PLANETS[0].au*PLANETS[0].radius;
 for(let i=1;i<PLANETS.length;i++){const a=PLANETS[i-1],b=PLANETS[i];if(r<=b.au)return a.radius+(b.radius-a.radius)*(r-a.au)/(b.au-a.au)}
 const p=PLANETS.at(-1);return p.radius+Math.log1p((r-p.au)/p.au)*4;
}
export function physicalDistance(r){
 r=Math.max(0,r);if(r<=PLANETS[0].radius)return r/PLANETS[0].radius*PLANETS[0].au;
 for(let i=1;i<PLANETS.length;i++){const a=PLANETS[i-1],b=PLANETS[i];if(r<=b.radius)return a.au+(b.au-a.au)*(r-a.radius)/(b.radius-a.radius)}
 const p=PLANETS.at(-1);return p.au*(1+Math.expm1(Math.min(4,(r-p.radius)/4)));
}
export function displayToPhysical(v){const r=norm(v);return r?v.map(x=>x*physicalDistance(r)/r):[0,0,0]}
export function potentialAt(v,bs){const s=bs.find(x=>objectKey(x)==='sun')||bs.reduce((a,b)=>!a||b.m>a.m?b:a,null);if(!s)return 0;const p=displayToPhysical(v).map((x,i)=>x+s.p[i]);return bs.reduce((u,b)=>u+b.m/Math.max(.035,norm(sub(p,b.p))),0)}
export function displayPosition(b,bs){
 const s=bs.find(x=>objectKey(x)==='sun')||bs.reduce((a,b)=>!a||b.m>a.m?b:a,null);if(!s)return [0,0,0];const d=sub(b.p,s.p),r=norm(d);const base=r?d.map(x=>x*displayDistance(r)/r):[0,0,0];
 if(objectKey(b)==='moon'){const e=bs.find(x=>objectKey(x)==='earth');if(e){const v=sub(b.p,e.p),rr=norm(v),a=displayPosition(e,bs),w=clamp((.018-rr)/.012,0,1),q=rr?Math.min(1.5,.52*rr/.0025696)/rr:0;return base.map((x,i)=>x*(1-w)+(a[i]+v[i]*q)*w)}}
 return base;
}
export function createSolarExperiment(years=0){
 let bs=experimentBodies(years),time=0,history=[],events=[],action='',impacts=[];const initial=clone(bs);
 function snapshot(){history.push({bs:clone(bs),time,events:[...events],action});if(history.length>12)history.shift()}
 function find(id){return bs.find(b=>objectKey(b)===id)}
 function parent(b){const sun=find('sun')||bs.reduce((a,x)=>x!==b&&(!a||x.m>a.m)?x:a,null);return objectKey(b)==='moon'?(find('earth')||sun):sun}
 function mass(id,factor){const b=find(id);if(!b||![.5,2].includes(factor))return false;const type=objectType(id),m=clamp(b.m*factor,TYPES[type][1]*.125,TYPES[type][1]*8);if(m===b.m)return false;snapshot();b.m=m;b.r=type==='blackhole'?schwarzschildAU(m):TYPES[type][2]/AU_KM*Math.cbrt(m/TYPES[type][1]);action='mass.'+(factor>1?'up':'down');events=[];return true}
 function speed(id,factor){const b=find(id),p=b&&parent(b);if(!p||p===b||![0,.5,1,1.5].includes(factor))return false;const d=sub(b.p,p.p),r=norm(d);if(r<=0)return false;snapshot();const v=circular(p,b,r)*factor,n=Math.hypot(d[0],d[2]);if(n<1e-12){b.v=[p.v[0]+v,p.v[1],p.v[2]]}else b.v=[p.v[0]-v*d[2]/n,p.v[1],p.v[2]+v*d[0]/n];action='speed.'+String(factor).replace('.','_');events=[];return true}
 function asteroid(){if(find('asteroid')||!find('sun'))return false;snapshot();const s=find('sun'),e=find('earth'),a=e?Math.atan2(e.p[2]-s.p[2],e.p[0]-s.p[0])+.28:.5,r=1.45,b=body('asteroid',[s.p[0]+r*Math.cos(a),s.p[1],s.p[2]+r*Math.sin(a)]),v=circular(s,b,r)*.73;b.v=[s.v[0]-v*Math.sin(a),s.v[1],s.v[2]+v*Math.cos(a)];bs.push(b);action='asteroid';events=[];return true}
 function spawn(id){const type=SPAWN_TYPES[id],s=find('sun');if(!type||find(id)||!s||bs.length>=14)return false;snapshot();const r=id==='extra-planet'?2.5:id==='extra-star'?12:18,a=id==='extra-planet'?1.1:id==='extra-star'?2.3:4.4;const b=body(type,[s.p[0]+r*Math.cos(a),s.p[1],s.p[2]+r*Math.sin(a)],[0,0,0],id==='extra-star'?.5:1);b.key=id;b.name=id==='extra-star'?'ดาวฤกษ์ใหม่':id==='extra-planet'?'ดาวเคราะห์ใหม่':'หลุมดำใหม่';if(type==='blackhole')b.r=schwarzschildAU(b.m);const v=circular(s,b,r)*.85;b.v=[s.v[0]-v*Math.sin(a),s.v[1],s.v[2]+v*Math.cos(a)];bs.push(b);action='spawn.'+id;events=[];return true}
 function launch(id,direction,ratio){const b=find(id),p=b&&parent(b);if(!b||!p||p===b||!Array.isArray(direction)||direction.length!==3||!direction.every(Number.isFinite)||norm(direction)<1e-8||!Number.isFinite(ratio)||ratio<0||ratio>2.3)return false;snapshot();b.v=launchVelocity(b,p,direction,ratio);action='launch';events=[];return true}
 function scenario(kind){if(!['empty','binary','solar'].includes(kind))return false;snapshot();if(kind==='solar')bs=experimentBodies(years);else if(kind==='empty')bs=[body('sun')];else{const a=body('sun',[-1,0,0]),b=body('sun',[1,0,0],[0,0,0],.7);b.key='extra-star';b.name='ดาวฤกษ์คู่';const v=circular(a,b,2);a.v[2]=-v*b.m/(a.m+b.m);b.v[2]=v*a.m/(a.m+b.m);bs=center([a,b,body('earth',[0,0,5],[Math.sqrt(G*(a.m+b.m)/5),0,0])])}time=0;events=[];impacts=[];action='scenario.'+kind;return true}
 function place(id,display){const b=find(id),s=find('sun');if(!b||!s||b===s||!Array.isArray(display)||display.length!==3||!display.every(Number.isFinite)||norm(display)<.9||norm(display)>24)return false;const d=displayToPhysical(display),p=d.map((x,i)=>x+s.p[i]);if(bs.some(x=>x!==b&&norm(sub(p,x.p))<x.r+b.r))return false;snapshot();b.p=p;const v=circular(s,b,norm(d)),n=Math.hypot(d[0],d[2]);b.v=n>1e-9?[s.v[0]-v*d[2]/n,s.v[1],s.v[2]+v*d[0]/n]:[s.v[0]+v,s.v[1],s.v[2]];action='place';events=[];return true}
 function drainImpacts(){const result=impacts;impacts=[];return result}
 function advance(dt,budget=()=>false,rate=1){let left=Math.min(.05,Math.max(0,dt))*.12*clamp(Number.isFinite(rate)?rate:1,.25,4),n=0;while(left>1e-10&&n<96){if(n>4&&budget())break;const h=Math.min(left,recommendedStep(bs,.0001));const ev=step(bs,h,impact=>{const fake={p:impact.p,type:'impact'};impacts.push({p:displayPosition(fake,bs),types:impact.types});if(impacts.length>8)impacts.shift()});if(ev.length)events.push(...ev);events=events.slice(-3);time+=h;left-=h;n++}return n}
 function undo(){const h=history.pop();if(!h)return false;bs=h.bs;time=h.time;events=h.events;impacts=[];action=h.action;return true}
 function reset(){bs=clone(initial);time=0;history=[];events=[];impacts=[];action=''}
 function info(id){const b=find(id),p=b&&parent(b);if(!b)return null;const q=p&&p!==b?orbit(b,p):null;return {mass:b.m/TYPES[objectType(id)][1],ratio:q?.ratio??null,bound:q?.bound??null,ecc:q?.ecc??null}}
 return {bodies:()=>bs,find,mass,speed,asteroid,spawn,launch,scenario,place,drainImpacts,advance,undo,reset,info,canUndo:()=>history.length>0,time:()=>time,events:()=>[...events],action:()=>action};
}
