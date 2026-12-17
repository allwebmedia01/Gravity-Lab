// Short visual instructions remain usable without optional narration.
export const FLOW=Object.freeze({
 drop:{title:'ปล่อยลูกบอล',ready:'กดเริ่ม หรือจับลูกบอลแล้วปล่อย',observe:'ดูว่าลูกบอลตกถึงพื้นก่อนที่ไหน',result:'เปรียบเทียบเวลาที่ตก'},
 jump:{title:'กระโดด',ready:'กดเริ่ม หรือจับนักบินแล้วปล่อย',observe:'ดูว่านักบินกระโดดสูงแค่ไหน',result:'เปรียบเทียบความสูง'},
 weigh:{title:'ชั่งน้ำหนัก',ready:'กดเริ่ม หรือวางกล่องบนเครื่องชั่ง',observe:'ดูค่าบนเครื่องชั่ง',result:'เปรียบเทียบน้ำหนัก'},
 orbit:{title:'วงโคจร',ready:'เลือกความเร็วของโลก',observe:'ดูเส้นทางของโลก',result:'ดูวงโคจรที่เกิดขึ้น'},
 blackhole:{title:'หลุมดำ',ready:'เลือกมวลของหลุมดำ',observe:'ดูเส้นทางของวัตถุ',result:'ดูผลของแรงดึงดูด'}
});
export function flowPhase(stage){return stage==='result'?'result':['running','observe'].includes(stage)?'observe':stage==='ready'?'ready':'choose'}
export function flowTitle(id){return FLOW[id]?.title||'ทดลองแรงโน้มถ่วง'}
export function flowHint(id,phase){if(phase==='ready'&&['orbit','blackhole'].includes(id))return 'กดเริ่มทดลอง';return FLOW[id]?.[phase==='choose'?'ready':phase]||''}
export function flowCue(id,phase){const key=phase==='choose'||phase==='ready'?'intro':phase;if(['orbit','blackhole'].includes(id)){return 'orbit.'+(id==='orbit'?0:3)+'.'+(phase==='ready'?'aim':key)}return 'surface.'+id+'.'+key}
