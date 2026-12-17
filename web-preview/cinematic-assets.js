import * as THREE from './vendor/three.module.js';
import {GLTFLoader} from './vendor/GLTFLoader.js';
import {DRACOLoader} from './vendor/DRACOLoader.js';
import {clone} from './vendor/SkeletonUtils.js';
const draco=new DRACOLoader();draco.setDecoderPath(new URL('./vendor/draco/',import.meta.url).href);draco.setWorkerLimit(2);const loader=new GLTFLoader().setDRACOLoader(draco),cache=new Map();
function asset(file){if(!cache.has(file))cache.set(file,loader.loadAsync('assets/'+file).then(g=>g.scene));return cache.get(file)}
export async function studyModel(file,height){
 const original=await asset(file),model=clone(original),root=new THREE.Group();root.add(model);root.updateMatrixWorld(true);
 const bounds=new THREE.Box3().setFromObject(model),size=bounds.getSize(new THREE.Vector3()),center=bounds.getCenter(new THREE.Vector3());
 if(!Number.isFinite(size.y)||size.y<1e-6)throw Error('Invalid model bounds');
 const k=height/size.y;model.scale.multiplyScalar(k);model.position.sub(new THREE.Vector3(center.x,bounds.min.y,center.z).multiplyScalar(k));root.updateMatrixWorld(true);return root;
}
export function atmosphereRim(radius,color){
 const m=new THREE.ShaderMaterial({uniforms:{color:{value:new THREE.Color(color)},sun:{value:new THREE.Vector3()}},vertexShader:'varying vec3 n;varying vec3 worldPos;void main(){n=normalize(mat3(modelMatrix)*normal);worldPos=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(worldPos,1.);}',fragmentShader:'uniform vec3 color;uniform vec3 sun;varying vec3 n;varying vec3 worldPos;void main(){vec3 normal=normalize(n);float rim=pow(1.-abs(dot(normal,normalize(cameraPosition-worldPos))),3.);float day=smoothstep(-.3,.45,dot(normal,normalize(sun-worldPos)));gl_FragColor=vec4(color,rim*(.08+.7*day));}',side:THREE.FrontSide,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
 const mesh=new THREE.Mesh(new THREE.SphereGeometry(radius*1.045,48,32),m);mesh.raycast=()=>{};return mesh;
}

 // A low-cost emissive overlay: city lights only on the night side, based on the SSS night map.
export function nightLights(radius,map){
 const mat=new THREE.ShaderMaterial({uniforms:{nightMap:{value:map},sun:{value:new THREE.Vector3()}},vertexShader:'varying vec2 vUv;varying vec3 wn,wp;void main(){vUv=uv;wn=normalize(mat3(modelMatrix)*normal);wp=(modelMatrix*vec4(position,1.)).xyz;gl_Position=projectionMatrix*viewMatrix*vec4(wp,1.);}',fragmentShader:'uniform sampler2D nightMap;uniform vec3 sun;varying vec2 vUv;varying vec3 wn,wp;void main(){float d=dot(normalize(wn),normalize(sun-wp));float night=1.-smoothstep(-.18,.08,d);vec3 rgb=texture2D(nightMap,vUv).rgb;float lum=max(rgb.r,max(rgb.g,rgb.b));gl_FragColor=vec4(rgb*vec3(1.1,.94,.72),night*smoothstep(.025,.5,lum)*.95);}',transparent:true,depthWrite:false,blending:THREE.AdditiveBlending,toneMapped:false});
 const m=new THREE.Mesh(new THREE.SphereGeometry(radius*1.003,64,40),mat);m.raycast=()=>{};return m
}
// Offline studio-style reflection environment. Light cards are rendered once, not every frame.
export function makeLabEnvironment(renderer){
 const stage=new THREE.Scene();stage.background=new THREE.Color(0x202b3b);const box=new THREE.BoxGeometry(1,1,1);
 for(const [x,y,z,w,h,d,color,intensity] of [[0,4,0,7,.15,3,0xe2f1ff,3],[-4,1,1,.12,4,5,0xffdbb0,2],[4,1,-1,.12,4,5,0xb8e6ff,1.8],[0,1,-5,6,2,.12,0x94bccb,1.2]]){const mat=new THREE.MeshBasicMaterial({color:new THREE.Color(color).multiplyScalar(intensity),toneMapped:false}),m=new THREE.Mesh(box,mat);m.position.set(x,y,z);m.scale.set(w,h,d);stage.add(m)}
 const pmrem=new THREE.PMREMGenerator(renderer);const target=pmrem.fromScene(stage,.08,.1,30);stage.traverse(x=>x.material?.dispose());box.dispose();pmrem.dispose();return target;
}
