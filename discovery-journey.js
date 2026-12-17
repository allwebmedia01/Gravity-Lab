// Session-only progress; no user identifiers or network dependencies.
export const STATIONS=Object.freeze([
 {id:'drop',name:'ปล่อยลูกบอล',question:'ดาวไหนลูกบอลตกถึงพื้นก่อน?',learn:'แรงโน้มถ่วงมาก วัตถุตกเร็วกว่าเมื่อปล่อยจากความสูงเดียวกัน'},
 {id:'jump',name:'กระโดดบนดาว',question:'ดาวไหนกระโดดได้สูงที่สุด?',learn:'แรงโน้มถ่วงน้อย ทำให้กระโดดได้สูงและลอยนานขึ้น เมื่อความเร็วเริ่มต้นเท่ากัน'},
 {id:'weigh',name:'ชั่งน้ำหนัก',question:'กล่องเดียวกัน หนักเท่ากันทุกดาวไหม?',learn:'มวลเท่าเดิม แต่น้ำหนักเปลี่ยนตามแรงโน้มถ่วง'},
 {id:'orbit',name:'สร้างวงโคจร',question:'ถ้าโลกเคลื่อนที่ช้าหรือเร็วขึ้นจะเป็นอย่างไร?',learn:'ความเร็วและแรงโน้มถ่วงร่วมกันกำหนดวงโคจร'},
 {id:'collision',name:'ดาวเคราะห์น้อยชนกัน',question:'เมื่อดาวเคราะห์น้อยชนกันจะเกิดอะไรขึ้น?',learn:'ในแบบจำลองการรวมตัว มวลรวมคงเดิม แต่การชนจริงอาจแตกกระจาย'},
 {id:'blackhole',name:'หลุมดำ',question:'เมื่อมวลมากขึ้น แรงดึงดูดจะเปลี่ยนอย่างไร?',learn:'ที่ระยะเท่ากัน มวลมากขึ้นให้แรงดึงดูดมากขึ้นในแบบจำลองนิวตัน'}
]);
export const station=id=>STATIONS.find(s=>s.id===id);
export function createJourney(){
 const done=new Set();
 return {complete(id){if(!station(id)||done.has(id))return false;done.add(id);return true},has:id=>done.has(id),count:()=>done.size,next:()=>STATIONS.find(s=>!done.has(s.id))?.id??null,reset:()=>done.clear()};
}
export function cueKey(experience,kind,level,phase){
 if(experience==='overview')return 'overview.welcome';
 if(experience==='hub')return 'hub.welcome';
 if(experience==='surface')return 'surface.'+kind+'.'+({ready:'intro',running:'observe',result:'result'})[phase];
 if(experience==='kids')return 'orbit.'+level+'.'+({choose:'intro',ready:'aim',observe:'observe',result:'result'})[phase];
 if(experience==='collision')return 'collision.'+({ready:'intro',running:'observe',result:'result'})[phase];
 return null;
}
// Populate only when recordings are available. No placeholder HTTP requests.
export const VO_FILES=Object.freeze({});
export function createNarrator({files=VO_FILES,emit=()=>{},makeAudio=path=>new Audio(path)}={}){
 let previous=null,audio=null,pending=false,serial=0;
 function play(){if(!previous||!files[previous])return false;if(audio)audio.pause();const attempt=++serial;pending=false;try{audio=makeAudio(files[previous]);Promise.resolve(audio.play()).catch(()=>{if(attempt===serial)pending=true})}catch{audio=null;pending=true}return true}
 return {update(key){if(key===previous)return;serial++;if(audio){audio.pause();audio=null}pending=false;previous=key;if(!key)return;emit(key);if(files[key])play()},available(){return !!(previous&&files[previous])},replay:play,unlock(){if(pending)play()}};
}
