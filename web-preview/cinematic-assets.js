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
