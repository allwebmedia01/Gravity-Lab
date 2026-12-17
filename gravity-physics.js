// AU, Julian years, solar masses. Newtonian gravity; physical radius for contact.
export const G=4*Math.PI*Math.PI,AU_KM=149597870.7,YEAR_S=31557600;
export const TYPES={
sun:['ดวงอาทิตย์',1,695700,'2k_sun.jpg',0xffbb66],mercury:['ดาวพุธ',1.6601e-7,2439.7,'2k_mercury.jpg',0xaaa9a5],venus:['ดาวศุกร์',2.4478e-6,6051.8,'2k_venus_atmosphere.jpg',0xe4c68c],earth:['โลก',3.0035e-6,6371,'2k_earth_daymap.jpg',0x72bfff],moon:['ดวงจันทร์',3.694e-8,1737.4,'2k_moon.jpg',0xcccccc],mars:['ดาวอังคาร',3.227e-7,3389.5,'2k_mars.jpg',0xe99568],jupiter:['ดาวพฤหัสบดี',.0009546,69911,'2k_jupiter.jpg',0xd9b38b],saturn:['ดาวเสาร์',.0002858,58232,'2k_saturn.jpg',0xe4c99a],uranus:['ดาวยูเรนัส',.00004365,25362,'2k_uranus.jpg',0x8de5e7],neptune:['ดาวเนปจูน',.00005149,24622,'2k_neptune.jpg',0x6891f5],blackhole:['หลุมดำ',10,29.5325008,'2k_sun.jpg',0xeba372],asteroid:['ดาวเคราะห์น้อย',1e-12,5,'2k_moon.jpg',0xb0a39b]};
let uid=0;export function body(type,p=[0,0,0],v=[0,0,0],factor=1){const t=TYPES[type];return{id:++uid,type,name:t[0],m:t[1]*factor,r:t[2]/AU_KM*Math.cbrt(factor),p:[...p],v:[...v]}}
export const norm=p=>Math.hypot(...p),sub=(a,b)=>a.map((x,i)=>x-b[i]),dot=(a,b)=>a.reduce((s,x,i)=>s+x*b[i],0);
export function circular(a,b,r){return Math.sqrt(G*(a.m+b.m)/r)}
export function center(bs){const M=bs.reduce((s,b)=>s+b.m,0);for(const k of ['p','v']){const c=[0,1,2].map(i=>bs.reduce((s,b)=>s+b.m*b[k][i],0)/M);for(const b of bs)b[k]=sub(b[k],c)}return bs}
export function preset(name){let s=body('sun'),b=[s];if(name==='solar'){for(const [i,[type,r,e]] of [['mercury',.387,.206],['venus',.723,.007],['earth',1,.0167],['mars',1.524,.093],['jupiter',5.203,.049],['saturn',9.537,.057],['uranus',19.19,.046],['neptune',30.07,.011]].entries()){const t=i*2.399963,rr=r*(1-e),v=Math.sqrt(G*s.m*(2/rr-1/r));b.push(body(type,[rr*Math.cos(t),0,rr*Math.sin(t)],[-v*Math.sin(t),0,v*Math.cos(t)]))}const earth=b.find(x=>x.type==='earth'),d=.0025696,m=body('moon',earth.p.map((x,i)=>x+(i===0?d:0)));m.v=earth.v.map((x,i)=>x+(i===2?circular(earth,m,d):0));b.push(m)}else if(name==='binary'){s.p=[-.5,0,0];const t=body('sun',[.5,0,0],[0,0,0],.7),v=circular(s,t,1);s.v=[0,0,-v*t.m/(s.m+t.m)];t.v=[0,0,v*s.m/(s.m+t.m)];b.push(t,body('earth',[2.8,0,0],[0,0,Math.sqrt(G*(s.m+t.m)/2.8)]))}else if(name==='blackhole'){s=body('blackhole');const m=body('asteroid',[1,0,0]);m.v[2]=circular(s,m,1)*.83;b=[s,m]}else if(name==='moon'){s=body('earth');const m=body('moon',[.0025696,0,0]);m.v[2]=circular(s,m,.0025696)*.7;b=[s,m]}else{const e=body('earth',[1,0,0]);e.v[2]=circular(s,e,1)*(name==='escape'?1.1:.68);b.push(e)}return center(b)}
export function accelerations(bs){const a=bs.map(()=>[0,0,0]);for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){const d=sub(bs[j].p,bs[i].p),r2=dot(d,d),floor=Math.max(1e-14,(bs[i].r+bs[j].r)**2*.04),f=G/Math.pow(Math.max(r2,floor),1.5);for(let k=0;k<3;k++){a[i][k]+=d[k]*f*bs[j].m;a[j][k]-=d[k]*f*bs[i].m}}return a}
export function step(bs,dt,onCollision){const a=accelerations(bs);for(let i=0;i<bs.length;i++)for(let k=0;k<3;k++){bs[i].v[k]+=a[i][k]*dt/2;bs[i].p[k]+=bs[i].v[k]*dt}const z=accelerations(bs);for(let i=0;i<bs.length;i++)for(let k=0;k<3;k++)bs[i].v[k]+=z[i][k]*dt/2;const events=[];for(let i=0;i<bs.length;i++)for(let j=bs.length-1;j>i;j--){const x=bs[i],y=bs[j];if(norm(sub(x.p,y.p))<=x.r+y.r){const m=x.m+y.m,large=x.m>=y.m?x:y;events.push(x.name+' + '+y.name);onCollision?.({p:x.p.map((v,k)=>(v*x.m+y.p[k]*y.m)/m),m,types:[x.type,y.type]});bs[i]={...large,m,r:large.type==='blackhole'?2.95325008*m/AU_KM:Math.cbrt(x.r**3+y.r**3),p:x.p.map((v,k)=>(v*x.m+y.p[k]*y.m)/m),v:x.v.map((v,k)=>(v*x.m+y.v[k]*y.m)/m)};bs.splice(j,1)}}return events}
export function energy(bs){let e=0;for(let i=0;i<bs.length;i++){e+=.5*bs[i].m*dot(bs[i].v,bs[i].v);for(let j=i+1;j<bs.length;j++)e-=G*bs[i].m*bs[j].m/Math.max(1e-12,norm(sub(bs[i].p,bs[j].p)))}return e}
export function orbit(b,p){const d=sub(b.p,p.p),v=sub(b.v,p.v),r=Math.max(1e-12,norm(d)),mu=G*(b.m+p.m),speed=norm(v),eps=speed*speed/2-mu/r,h2=Math.max(0,r*r*speed*speed-dot(d,v)**2),ecc=Math.sqrt(Math.max(0,1+2*eps*h2/(mu*mu)));return{r,speed,ratio:speed/Math.sqrt(mu/r),ecc,bound:eps<0,period:eps<0?2*Math.PI*Math.sqrt((-mu/(2*eps))**3/mu):Infinity}}
export function setVelocity(b,p,ratio){const d=sub(b.p,p.p),r=Math.max(1e-12,norm(d)),v=circular(b,p,r)*ratio,n=Math.hypot(d[0],d[2])||1;b.v=[p.v[0]-v*d[2]/n,p.v[1],p.v[2]+v*d[0]/n]}
export function primary(bs,b){return bs.filter(x=>x!==b).sort((a,c)=>c.m/Math.max(1e-18,norm(sub(c.p,b.p))**2)-a.m/Math.max(1e-18,norm(sub(a.p,b.p))**2))[0]}

// Limit the integration step around close encounters (dynamical and crossing times).
export function recommendedStep(bs,cap=.000025){
 let h=cap;
 for(let i=0;i<bs.length;i++)for(let j=i+1;j<bs.length;j++){
 const a=bs[i],b=bs[j],r=Math.max(a.r+b.r,norm(sub(a.p,b.p)),1e-12),v=norm(sub(a.v,b.v));
 h=Math.min(h,.035*Math.sqrt(r**3/(G*(a.m+b.m))),.08*r/Math.max(v,1e-10));
 }
 return Math.max(1e-12,h)
}
