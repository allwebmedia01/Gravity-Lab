import * as THREE from './vendor/three.module.js';
import {SURFACES,DROP_HEIGHT,JUMP_SPEED,WEIGH_MASS,PAIR_MASSES,weight,outcome,heightAt} from './surface-physics.js?v=06';
export function createSurfaceLab(texture){
 const group=new THREE.Group(),stations=[],size=.85;
 let kind='drop',status='ready',time=0,detail=false,landed=new Set(),held=null;const buttons=[],actionTargets=[];
 function sign(text,w=2.4,h=.5,color='#e9f8ff'){
 const c=document.createElement('canvas');c.width=768;c.height=160;const x=c.getContext('2d');x.clearRect(0,0,768,160);x.fillStyle='#0e2435';x.beginPath();x.roundRect(4,4,760,152,22);x.fill();x.strokeStyle='#528693';x.lineWidth=3;x.stroke();x.font='bold 52px Sarabun';x.textAlign='center';x.fillStyle=color;x.fillText(text,384,99,720);
 const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;const m=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map:t,transparent:true,depthWrite:false,toneMapped:false}));return {mesh:m,canvas:c,ctx:x,tex:t}
 }
 function write(s,text){const x=s.ctx;x.clearRect(0,0,768,160);x.fillStyle='#102536';x.beginPath();x.roundRect(4,4,760,152,22);x.fill();x.strokeStyle='#528693';x.stroke();x.font='bold 47px Sarabun';x.textAlign='center';x.fillStyle='#dffcff';x.fillText(text,384,99,720);s.tex.needsUpdate=true}
 const floor=new THREE.Mesh(new THREE.BoxGeometry(9.6,.18,3.25),new THREE.MeshStandardMaterial({color:0x102535,metalness:.45,roughness:.5}));floor.position.set(0,-.13,0);group.add(floor);
 // Real-sized laboratory framing, window and lit work benches.
 const walls=new THREE.Group();group.add(walls);const steel=new THREE.MeshStandardMaterial({color:0x294552,metalness:.55,roughness:.46}),glow=new THREE.MeshBasicMaterial({color:0x74dedf,toneMapped:false});
 function beam(w,h,d,x,y,z,m=steel){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);walls.add(o);return o}
 beam(12,.24,8,0,-.45,-.3);beam(12,.18,.3,0,4.85,-1.8);for(const x of [-5.8,-3.05,0,3.05,5.8]){beam(.14,5,.22,x,2.2,-1.9);beam(.065,4.3,.09,x,2.2,-1.74,glow)}beam(12,.16,.24,0,.1,-1.9);for(const x of [-5.4,5.4]){beam(.2,4.8,4,x,2,-.6);beam(.045,.05,4.0,x,4.4,-.6,glow)}
 const banner=sign('GRAVITY / SURFACE LAB',6.3,.65);banner.mesh.position.set(0,4.95,-1.5);group.add(banner.mesh);
 const sun=new THREE.DirectionalLight(0xffeed9,2);sun.position.set(-4,8,5);group.add(sun);
 for(const [i,p] of SURFACES.entries()){
 const x=(i-1)*3.1,s=new THREE.Group();s.position.x=x;group.add(s);
 const platform=new THREE.Mesh(new THREE.CylinderGeometry(1.24,1.35,.13,64),new THREE.MeshStandardMaterial({color:0x183746,metalness:.5,roughness:.55}));platform.position.y=-.035;s.add(platform);
 const rim=new THREE.Mesh(new THREE.TorusGeometry(1.19,.018,8,64),new THREE.MeshBasicMaterial({color:p.color,toneMapped:false}));rim.rotation.x=-Math.PI/2;rim.position.y=.045;s.add(rim);
 const globe=new THREE.Mesh(new THREE.SphereGeometry(.49,48,32),new THREE.MeshStandardMaterial({map:texture(p.texture),roughness:1}));globe.position.set(0,3.9,-.55);s.add(globe);
 const title=sign(p.name,2.25,.47);title.mesh.position.set(0,3.16,-.65);s.add(title.mesh);
 const meter=sign('',2.35,.46);meter.mesh.position.set(0,.23,1.47);meter.mesh.rotation.x=-.13;s.add(meter.mesh);
 const ball=new THREE.Mesh(new THREE.SphereGeometry(.23,32,24),new THREE.MeshStandardMaterial({color:0xffd17b,metalness:.25,roughness:.34}));s.add(ball);
 const ball2=new THREE.Mesh(new THREE.SphereGeometry(.23,32,24),new THREE.MeshStandardMaterial({color:0x64d5e7,metalness:.25,roughness:.34}));s.add(ball2);
 const pairLabel=sign('1 kg       5 kg',2.2,.39);pairLabel.mesh.position.set(0,2.53,.18);s.add(pairLabel.mesh);
 const scaleDeck=new THREE.Group();const base=new THREE.Mesh(new THREE.BoxGeometry(1.52,.16,1.1),new THREE.MeshStandardMaterial({color:0x345364,metalness:.5,roughness:.45}));base.position.y=.13;scaleDeck.add(base);const cube=new THREE.Mesh(new THREE.BoxGeometry(.7,.7,.7),new THREE.MeshStandardMaterial({color:0xd6ad68,metalness:.25,roughness:.5}));cube.position.y=.57;scaleDeck.add(cube);const massSign=sign('2 kg',1.18,.35);massSign.mesh.position.set(0,.9,.52);scaleDeck.add(massSign.mesh);const bar=new THREE.Mesh(new THREE.BoxGeometry(.12,1,.12),new THREE.MeshBasicMaterial({color:p.color,toneMapped:false}));bar.position.set(.83,.2,0);scaleDeck.add(bar);s.add(scaleDeck);
 const figure=new THREE.Group();const white=new THREE.MeshStandardMaterial({color:0xdce8ed,roughness:.7}),visor=new THREE.MeshStandardMaterial({color:0x204858,metalness:.65,roughness:.25});
 const suit=(g,m,x,y,z)=>{const o=new THREE.Mesh(g,m);o.position.set(x,y,z);figure.add(o);return o};
 suit(new THREE.CapsuleGeometry(.14,.28,5,12),white,0,.46,0);suit(new THREE.SphereGeometry(.17,24,16),white,0,.79,0);const face=suit(new THREE.SphereGeometry(.13,20,12),visor,0,.79,.10);face.scale.set(1,.78,.5);
 for(const k of [-1,1]){suit(new THREE.CapsuleGeometry(.057,.22,4,8),white,k*.095,.15,0);const arm=suit(new THREE.CapsuleGeometry(.048,.23,4,8),white,k*.205,.46,0);arm.rotation.z=k*.35}
 figure.scale.setScalar(.9);s.add(figure);
 const ticks=[];for(let h=0;h<=3;h+=.5){ticks.push(new THREE.Vector3(.82,.05+h*size,-.15),new THREE.Vector3(.82+(Number.isInteger(h)?.21:.10),.05+h*size,-.15))}ticks.push(new THREE.Vector3(.82,.05,-.15),new THREE.Vector3(.82,2.6,-.15));const ruler=new THREE.LineSegments(new THREE.BufferGeometry().setFromPoints(ticks),new THREE.LineBasicMaterial({color:p.color,transparent:true,opacity:.7}));s.add(ruler);
 stations.push({p,s,ball,ball2,pairLabel,scaleDeck,cube,massSign,bar,figure,globe,meter,title,ruler,last:''});ball.userData.surface='drop';ball2.userData.surface='drop';cube.userData.surface='weigh';for(const o of figure.children)o.userData.surface='jump';
 }
 function render(){for(const st of stations){const {p,ball,ball2,pairLabel,scaleDeck,cube,massSign,bar,figure,meter,ruler}=st,o=outcome(p.g,kind),h=heightAt(p.g,kind,time),pair=kind==='pair',weigh=kind==='weigh';ball.visible=kind==='drop'||pair;ball2.visible=pair;pairLabel.mesh.visible=pair;scaleDeck.visible=weigh;ruler.visible=!weigh&&!pair;figure.visible=kind==='jump';ball.position.set(pair?-.43:0,.27+h*size,0);ball2.position.set(.43,.27+h*size,0);ball.material.emissive.setHex(held?.st===st&&held.kind==='drop'?0xffa344:0);ball2.material.emissive.setHex(held?.st===st&&held.kind==='drop'?0x22a3c4:0);if(weigh&&held?.st!==st){const q=status==='ready'?-1.03:0;cube.position.set(q,.57,0);massSign.mesh.position.set(q,.98,.5)}figure.position.set(0,.05+h*size,0);
 const done=status==='result'||status==='running'&&time>=o.duration;
 const force=weight(WEIGH_MASS,p.g),amount=status==='ready'?0:Math.min(1,time/o.duration);bar.scale.y=Math.max(.001,force/20*1.85*amount);bar.position.y=.2+bar.scale.y/2;
 const text=weigh?(done?force.toFixed(2)+' N':status==='running'?'กำลังชั่ง…':detail?p.g.toFixed(2)+' m/s²':'พร้อมชั่ง'):done?(kind==='jump'?o.peak.toFixed(2)+' m · '+o.duration.toFixed(2)+' s':pair?o.duration.toFixed(2)+' s ทั้งคู่':o.duration.toFixed(2)+' s'):status==='running'?Math.min(time,o.duration).toFixed(2)+' s':detail?p.g.toFixed(2)+' m/s²':'พร้อมทดลอง';if(text!==st.last){st.last=text;write(meter,text)}}}
 function reset(k=kind){held=null;kind=k;status='ready';time=0;landed.clear();render()}
 function start(){held=null;time=0;status='running';landed.clear();render()}
 function tick(dt){for(const st of stations)st.globe.rotation.y+=dt*.13;if(status!=='running')return false;time+=dt;for(const st of stations)if(time>=outcome(st.p.g,kind).duration)landed.add(st.p.id);if(landed.size===stations.length){status='result';render();return true}render();return false}
 function toggleDetail(){detail=!detail;render()}
 function setInstruction(text){write(banner,text)}
 function setActions(items){for(const b of buttons){group.remove(b.mesh);b.mesh.geometry.dispose();b.mesh.material.dispose();b.tex.dispose()}buttons.length=actionTargets.length=0;const width=2.5;items.forEach((item,i)=>{const b=sign(item.label,width,.52,item.primary?'#8af7df':'#b1cad7');b.mesh.position.set((i-(items.length-1)/2)*2.63,-.015,2.85);b.mesh.rotation.x=-.12;b.mesh.userData.action=item.action;group.add(b.mesh);buttons.push(b);actionTargets.push(b.mesh)})}
 function action(ray){group.updateWorldMatrix(true,true);return new THREE.Raycaster(ray.origin,ray.direction).intersectObjects(actionTargets)[0]?.object.userData.action||null}
 function grab(ray){if(status!=='ready'||held)return false;group.updateWorldMatrix(true,true);const targets=stations.flatMap(st=>kind==='weigh'?[st.cube]:kind==='jump'?st.figure.children:kind==='pair'?[st.ball,st.ball2]:[st.ball]);const hit=new THREE.Raycaster(ray.origin,ray.direction).intersectObjects(targets)[0];if(!hit)return false;const st=stations.find(s=>[s.ball,s.ball2,s.cube,...s.figure.children].includes(hit.object));held={st,kind:hit.object.userData.surface,valid:false};render();return true}
 function move(ray){if(!held||held.kind!=='weigh')return;const st=held.st;st.scaleDeck.updateWorldMatrix(true,false);const r=ray.clone().applyMatrix4(st.scaleDeck.matrixWorld.clone().invert()),p=r.intersectPlane(new THREE.Plane(new THREE.Vector3(0,0,1),0),new THREE.Vector3());if(!p)return;st.cube.position.set(THREE.MathUtils.clamp(p.x,-1.35,1.35),THREE.MathUtils.clamp(p.y,.57,1.6),0);st.massSign.mesh.position.set(st.cube.position.x,st.cube.position.y+.43,.5);held.valid=Math.abs(p.x)<.53&&p.y<1.45&&p.y>.2;st.cube.material.emissive.setHex(held.valid?0x185e46:0x452d0c)}
 function release(ray){if(!held)return false;move(ray);const h=held;held=null;h.st.cube.material.emissive.setHex(0);render();return h.kind!=='weigh'||h.valid}
 function cancel(){if(held){held.st.cube.material.emissive.setHex(0);held=null;render()}}
 function state(){return {kind,status,time,detail,landed:[...landed],results:SURFACES.map(p=>({...p,...outcome(p.g,kind),height:heightAt(p.g,kind,time),force:weight(WEIGH_MASS,p.g),mass:WEIGH_MASS}))}}
 reset();group.visible=false;return {group,reset,start,tick,toggleDetail,state,setInstruction,setActions,action,grab,move,release,cancel,stations}
}
