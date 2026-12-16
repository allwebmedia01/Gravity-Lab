import * as THREE from './vendor/three.module.js';
export function createDiscoveryCenter(texture){
 const root=new THREE.Group(),targets=[],rotators=[],lights=[],signs=[],sharedSphere=new THREE.SphereGeometry(1,36,24);
 const metal=new THREE.MeshStandardMaterial({color:0x233d4c,metalness:.52,roughness:.42}),dark=new THREE.MeshStandardMaterial({color:0x101e2c,metalness:.3,roughness:.64}),trim=new THREE.MeshStandardMaterial({color:0x6c899b,metalness:.65,roughness:.4}),cyan=new THREE.MeshBasicMaterial({color:0x72e5e6,toneMapped:false});
 function box(w,h,d,x,y,z,m,parent=root){const o=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),m);o.position.set(x,y,z);parent.add(o);return o}
 function ring(r,t,x,y,z,m,parent=root){const o=new THREE.Mesh(new THREE.TorusGeometry(r,t,8,64),m);o.rotation.x=-Math.PI/2;o.position.set(x,y,z);parent.add(o);return o}
 function textMesh(title,sub,w,h,color='#81eadf'){
 const c=document.createElement('canvas');c.width=1024;c.height=256;const ctx=c.getContext('2d');ctx.fillStyle='#0b1925';ctx.fillRect(0,0,1024,256);ctx.strokeStyle=color;ctx.lineWidth=5;ctx.strokeRect(6,6,1012,244);ctx.fillStyle=color;ctx.font='bold 48px Sarabun';ctx.textAlign='center';ctx.fillText(sub,512,72,950);ctx.fillStyle='#f3fbff';ctx.font='bold 80px Sarabun';ctx.fillText(title,512,182,950);const map=new THREE.CanvasTexture(c);map.colorSpace=THREE.SRGBColorSpace;const mesh=new THREE.Mesh(new THREE.PlaneGeometry(w,h),new THREE.MeshBasicMaterial({map,toneMapped:false}));return {mesh,redraw(nextTitle=title,nextSub=sub){ctx.fillStyle='#0b1925';ctx.fillRect(0,0,1024,256);ctx.strokeStyle=color;ctx.lineWidth=5;ctx.strokeRect(6,6,1012,244);ctx.textAlign='center';ctx.fillStyle=color;ctx.font='bold 48px Sarabun';ctx.fillText(nextSub,512,72,950);ctx.fillStyle='#f3fbff';ctx.font='bold 80px Sarabun';ctx.fillText(nextTitle,512,182,950);map.needsUpdate=true}}}
 function globe(file,r,x,y,z,parent){const o=new THREE.Mesh(sharedSphere,new THREE.MeshStandardMaterial({map:texture(file),roughness:1}));o.scale.setScalar(r);o.position.set(x,y,z);parent.add(o);rotators.push(o);return o}
 // Observation hall with panoramic space window, illuminated floor and structural beams.
 box(15,.25,12,0,-.22,-.4,dark);
 box(15,.12,1.4,0,.02,4.75,metal);
 for(const x of [-7.3,7.3]){box(.45,6.9,11,x,3.2,-.5,metal);box(.09,5.8,.09,x*.98,3.0,3.7,cyan)}
 for(const y of [0,6.8])box(15,.34,.64,0,y,-5.3,metal);
 for(const x of [-7.1,-3.65,0,3.65,7.1])box(.15,6.5,.48,x,3.45,-5.3,trim);
 box(15,.24,10,0,6.9,-.7,dark);
 for(const x of [-5.6,-2.8,0,2.8,5.6])box(.045,.03,9.8,x,-.075,-.4,cyan);
 for(const x of [-6.3,6.3])box(.09,.05,9.8,x,6.75,-.4,cyan);
 const earth=globe('2k_earth_daymap.jpg',2.4,-6.3,4.5,-12,root);
 const top=textMesh('GRAVITY DISCOVERY CENTER','ALLWEB · SCIENCE EXHIBITION',7.8,.82);top.mesh.position.set(0,6.15,-2.9);root.add(top.mesh);
 const entries=[['drop','ปล่อยลูกบอล','01 / FREE FALL',0x64d5e7],['orbit','สร้างวงโคจร','02 / ORBIT',0xffc779],['jump','กระโดดบนดาว','03 / JUMP',0x80c9f0],['weigh','ชั่งน้ำหนัก','04 / WEIGHT',0x79dfbe],['collision','ทดลองชนดาว','05 / COLLISION',0xc1a8ff],['blackhole','หลุมดำ','06 / GRAVITY',0xff9968]];
 for(let i=0;i<entries.length;i++){
 const [id,title,sub,col]=entries[i],g=new THREE.Group(),x=(i%3-1)*4.2,y=i<3?3.35:.35;g.position.set(x,y,-2.4);root.add(g);const accent=new THREE.MeshBasicMaterial({color:col,toneMapped:false});
 box(3.68,2.65,.18,0,1.04,-.63,dark,g);box(3.8,.18,1.9,0,-.15,.18,metal,g);box(3.7,.055,.06,0,-.035,1.14,accent,g);for(const k of [-1,1])box(.09,2.48,.08,k*1.82,1.1,-.48,accent,g);
 const sign=textMesh(title,sub,3.35,.76,'#a6e7e4');sign.mesh.position.set(0,.36,.99);g.add(sign.mesh);signs.push({id,title,sub,sign});
 const icon=new THREE.Group();icon.position.set(0,1.45,.2);g.add(icon);
 if(id==='orbit'){globe('2k_sun.jpg',.53,-.35,0,0,icon);globe('2k_earth_daymap.jpg',.22,.83,.1,0,icon);const r=ring(1.19,.018,0,0,0,accent,icon);r.rotation.x=.84;r.rotation.z=.35}
 else if(id==='blackhole'){const black=new THREE.Mesh(sharedSphere,new THREE.MeshBasicMaterial({color:0x030508}));black.scale.setScalar(.52);icon.add(black);for(const [r,t] of [[.72,.055],[.95,.07],[1.12,.028]]){const o=ring(r,t,0,0,0,accent,icon);o.rotation.x=.83;o.rotation.z=.24}}
 else if(id==='collision'){globe('2k_moon.jpg',.43,-.78,0,0,icon);globe('2k_moon.jpg',.43,.78,0,0,icon);for(const k of [-1,1])icon.add(new THREE.ArrowHelper(new THREE.Vector3(-k,0,0),new THREE.Vector3(k*.41,0,.2),.35,col,.15,.12))}
 else if(id==='weigh'){box(1.45,.15,.9,0,-.45,0,trim,icon);box(.65,.65,.65,0,-.04,0,new THREE.MeshStandardMaterial({color:col,roughness:.4}),icon);box(.14,1,.14,.94,0,0,accent,icon)}
 else if(id==='jump'){globe('2k_moon.jpg',.51,-.67,-.12,0,icon);const a=new THREE.ArrowHelper(new THREE.Vector3(0,1,0),new THREE.Vector3(.49,-.55,0),1.4,col,.32,.28);icon.add(a)}
 else{for(let k=0;k<(id==='pair'?2:1);k++){const b=new THREE.Mesh(sharedSphere,new THREE.MeshStandardMaterial({color:k?0x6fd8ed:0xffc875,metalness:.2,roughness:.32}));b.scale.setScalar(.31);b.position.set(id==='pair'?(k-.5)*.88:0,.45,0);icon.add(b)}box(1.65,.09,.65,0,-.48,0,trim,icon);const a=new THREE.ArrowHelper(new THREE.Vector3(0,-1,0),new THREE.Vector3(0,.04,.1),.47,col,.18,.16);icon.add(a)}
 const hit=new THREE.Mesh(new THREE.BoxGeometry(3.8,2.75,1.8),new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false}));hit.position.set(0,1.04,.15);hit.userData.station=id;g.add(hit);targets.push(hit);lights.push({id,accent});
 }
 // Two in-world options, accessible without opening the floating menu.
 let tourSign;for(const [i,item] of [['overview','ภาพรวมสุริยะ','SOLAR SYSTEM'],['tour','เริ่มสำรวจ','DISCOVERY TOUR'],['mission','ภารกิจท้าทาย','MISSION LAB'],['advanced','โหมดละเอียด','ADVANCED LAB']].entries()){const [id,title,sub]=item,sign=textMesh(title,sub,3.0,.66);sign.mesh.position.set((i-1.5)*3.3,.38,1.5);sign.mesh.userData.station=id;if(id==='tour')tourSign=sign;root.add(sign.mesh);targets.push(sign.mesh)}
 const l=new THREE.DirectionalLight(0xe2f7ff,2.4);l.position.set(0,8,8);root.add(l);const fill=new THREE.HemisphereLight(0x9ad4f0,0x435461,1.1);root.add(fill);
 root.visible=false;
 function pick(ray){root.updateWorldMatrix(true,true);return new THREE.Raycaster(ray.origin,ray.direction).intersectObjects(targets)[0]?.object.userData.station||null}
 function tick(dt){for(const m of rotators)m.rotation.y+=dt*.16}
 function setProgress(journey){const n=journey.count();top.redraw('GRAVITY DISCOVERY CENTER',n===6?'นักสำรวจแรงโน้มถ่วง · สำเร็จ 6 / 6':'สะสมตรานักสำรวจ · '+n+' / 6');for(const item of signs)item.sign.redraw(item.title,journey.has(item.id)?'ทดลองสำเร็จ · '+item.sub.slice(0,2):item.sub);tourSign.redraw(n===6?'เริ่มรอบใหม่':n?'เล่นต่อ':'เริ่มสำรวจ','DISCOVERY TOUR');tourSign.mesh.userData.station=n===6?'restart':'tour'}
 return {root,targets,pick,tick,setProgress}
}
