import * as THREE from './vendor/three.module.js';
import {TYPES} from './gravity-physics.js';
import {makeSolarAtmosphere,updateSolarAtmosphere} from './solar-atmosphere.js';
import {PLANETS,overviewPosition} from './solar-overview-data.js';
import {createSolarExperiment,displayPosition} from './solar-experiment.js';
export function createSolarOverview(texture){
 const root=new THREE.Group(),targets=[],planets=[],sphere=new THREE.SphereGeometry(1,48,32);let years=0,running=true,selected=null,showNames=true,experiment=null,lastTrail=0,trailPoints=[];const trail=new THREE.Line(new THREE.BufferGeometry(),new THREE.LineBasicMaterial({color:0xffcb76,transparent:true,opacity:.85}));root.add(trail);trail.visible=false;
 const label=(title,w=2.1,h=.44)=>{const c=document.createElement('canvas');c.width=512;c.height=112;const x=c.getContext('2d');x.textAlign='center';x.font='bold 50px Sarabun';x.shadowColor='#020711';x.shadowBlur=9;x.fillStyle='#e6faff';x.fillText(title,256,72,480);const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;const s=new THREE.Sprite(new THREE.SpriteMaterial({map,transparent:true,depthWrite:false,toneMapped:false}));s.scale.set(w,h,1);return s};
 const sun=new THREE.Mesh(sphere,new THREE.MeshBasicMaterial({map:texture(TYPES.sun[3]),toneMapped:false}));sun.scale.setScalar(.95);sun.userData.planet='sun';root.add(sun);targets.push(sun);const atmosphere=makeSolarAtmosphere(.95);root.add(atmosphere);const sunLabel=label('ดวงอาทิตย์');sunLabel.position.y=1.35;root.add(sunLabel);
 const key=new THREE.DirectionalLight(0xffecd5,2.6);key.position.set(4,10,7);root.add(key);root.add(new THREE.HemisphereLight(0xc5eaff,0x627088,1.05));
 for(const p of PLANETS){
 const orbit=new THREE.LineLoop(new THREE.BufferGeometry().setFromPoints(Array.from({length:160},(_,i)=>new THREE.Vector3(p.radius*Math.cos(i*Math.PI/80),-.06,p.radius*Math.sin(i*Math.PI/80)))),new THREE.LineBasicMaterial({color:0x5b90ab,transparent:true,opacity:.4}));root.add(orbit);
 const g=new THREE.Group();root.add(g);const mesh=new THREE.Mesh(sphere,new THREE.MeshStandardMaterial({map:texture(TYPES[p.id][3]),roughness:1}));mesh.scale.setScalar(p.size);mesh.userData.planet=p.id;g.add(mesh);targets.push(mesh);
 if(p.id==='earth'){const clouds=new THREE.Mesh(sphere,new THREE.MeshStandardMaterial({map:texture('2k_earth_clouds.jpg'),alphaMap:texture('2k_earth_clouds.jpg'),transparent:true,opacity:.4,depthWrite:false}));clouds.scale.setScalar(p.size*1.025);g.add(clouds);const moon=new THREE.Mesh(sphere,new THREE.MeshStandardMaterial({map:texture(TYPES.moon[3]),roughness:1}));moon.scale.setScalar(.08);moon.position.x=.52;moon.userData.planet='moon';root.add(moon);targets.push(moon)}
 if(p.id==='saturn'){const ring=new THREE.RingGeometry(p.size*1.35,p.size*2.3,64),ps=ring.attributes.position,uv=ring.attributes.uv;for(let i=0;i<ps.count;i++)uv.setXY(i,(Math.hypot(ps.getX(i),ps.getY(i))/p.size-1.35)/.95,.5);const m=new THREE.Mesh(ring,new THREE.MeshBasicMaterial({map:texture('2k_saturn_ring_alpha.png'),transparent:true,side:THREE.DoubleSide,depthWrite:false}));m.rotation.x=-Math.PI/2+.22;g.add(m)}
 const name=label(TYPES[p.id][0]);name.position.y=p.size+.36;g.add(name);planets.push({p,g,mesh,name,orbit});
 }
 const asteroid=new THREE.Mesh(sphere,new THREE.MeshStandardMaterial({map:texture(TYPES.moon[3]),color:0xaaa49a,roughness:1}));asteroid.scale.set(.16,.12,.13);asteroid.userData.planet='asteroid';asteroid.visible=false;root.add(asteroid);const asteroidName=label('ดาวเคราะห์น้อย');asteroidName.visible=false;root.add(asteroidName);
 const marker=new THREE.Mesh(new THREE.RingGeometry(.95,1.05,64),new THREE.MeshBasicMaterial({color:0x90f7e9,side:THREE.DoubleSide,transparent:true,opacity:.9}));marker.rotation.x=-Math.PI/2;root.add(marker);marker.visible=false;
 const c=document.createElement('canvas');c.width=1024;c.height=256;const x=c.getContext('2d');x.fillStyle='#102c3b';x.fillRect(0,0,1024,256);x.strokeStyle='#8fe3df';x.lineWidth=8;x.strokeRect(5,5,1014,246);x.fillStyle='#eafffa';x.font='bold 78px Sarabun';x.textAlign='center';x.fillText('เลือกการทดลอง',512,145,940);x.font='32px Sarabun';x.fillText('GRAVITY LAB',512,210);const tex=new THREE.CanvasTexture(c);tex.colorSpace=THREE.SRGBColorSpace;const entry=new THREE.Mesh(new THREE.PlaneGeometry(3.8,.95),new THREE.MeshBasicMaterial({map:tex,side:THREE.DoubleSide,toneMapped:false}));entry.rotation.x=-.65;entry.position.set(0,.45,12.5);entry.userData.planet='experiments';root.add(entry);targets.push(entry);
 function resetTrail(){trailPoints=[];lastTrail=-1;trail.geometry.dispose();trail.geometry=new THREE.BufferGeometry();trail.visible=false}
 function tick(dt){
 if(running){if(experiment){const start=performance.now();experiment.advance(dt,()=>performance.now()-start>4)}else years+=dt*.10}
 sun.rotation.y+=dt*.10;updateSolarAtmosphere(atmosphere,years+ (experiment?.time()||0));const bs=experiment?.bodies(),earth=planets.find(o=>o.p.id==='earth'),moon=targets.find(t=>t.userData.planet==='moon');
 for(const o of planets){const b=experiment?.find(o.p.id);o.g.visible=!experiment||!!b;if(o.g.visible)o.g.position.set(...(experiment?displayPosition(b,bs):overviewPosition(o.p,years)));o.mesh.rotation.y+=dt*.18;o.name.visible=showNames;o.orbit.material.opacity=experiment?.12:selected===o.p.id?.8:.4}
 if(moon){const m=experiment?.find('moon');moon.visible=!experiment||!!m;if(experiment&&m){moon.position.set(...displayPosition(m,bs))}else if(!experiment){moon.position.copy(earth.g.position).add(new THREE.Vector3(.52*Math.cos(years*2*Math.PI/.0748),0,.52*Math.sin(years*2*Math.PI/.0748)))}}
 const a=experiment?.find('asteroid');asteroid.visible=!!a;asteroidName.visible=!!a&&showNames;if(a){asteroid.position.set(...displayPosition(a,bs));asteroid.rotation.y+=dt*.35;asteroidName.position.copy(asteroid.position).add(new THREE.Vector3(0,.32,0));if(!targets.includes(asteroid))targets.push(asteroid)}else if(targets.includes(asteroid)){targets.splice(targets.indexOf(asteroid),1)}
 sunLabel.visible=showNames;root.updateWorldMatrix(true,true);const target=selected&&targets.find(t=>t.userData.planet===selected&&t.visible&&t.parent.visible);marker.visible=!!target&&target!==entry;
 if(marker.visible){const pos=target.getWorldPosition(new THREE.Vector3());root.worldToLocal(pos);marker.position.set(pos.x,-.02,pos.z);marker.scale.setScalar(selected==='sun'?1.16:selected==='moon'?.14:(PLANETS.find(p=>p.id===selected)?.size||.18)*1.4);if(experiment&&selected!=='sun'&&experiment.time()-lastTrail>.002){lastTrail=experiment.time();trailPoints.push(pos.clone());if(trailPoints.length>200)trailPoints.shift();trail.geometry.dispose();trail.geometry=new THREE.BufferGeometry().setFromPoints(trailPoints);trail.visible=trailPoints.length>1}}
 else trail.visible=false;
 }
 function change(kind,id,value){if(!experiment)experiment=createSolarExperiment(years);const ok=kind==='mass'?experiment.mass(id,value):kind==='speed'?experiment.speed(id,value):experiment.asteroid();if(ok){running=true;resetTrail();tick(0)}return ok}
 function undo(){if(!experiment?.undo())return false;running=false;resetTrail();tick(0);return true}
 function reset(){experiment=null;running=true;resetTrail();tick(0)}
 function state(){return {active:!!experiment,running,selected,info:experiment?.info(selected),action:experiment?.action()||'',events:experiment?.events()||[],canUndo:!!experiment?.canUndo(),asteroid:!!experiment?.find('asteroid')}}
 function pick(r){root.updateWorldMatrix(true,true);return new THREE.Raycaster(r.origin,r.direction).intersectObjects(targets.filter(t=>t.visible&&t.parent.visible))[0]?.object.userData.planet||null}
 function select(id){if(selected!==id)resetTrail();selected=id;tick(0)}
 function toggle(){running=!running;return running}
 function toggleNames(){showNames=!showNames;return showNames}
 tick(0);root.visible=false;return {root,targets,pick,tick,select,toggle,toggleNames,change,undo,reset,state};
}
