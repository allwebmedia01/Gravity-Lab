// The public experience contains five independent, repeatable experiments.
export const EXPERIMENTS=Object.freeze([
 {id:'drop',name:'ปล่อยลูกบอล',subtitle:'เปรียบเทียบการตก'},
 {id:'jump',name:'กระโดด',subtitle:'เปรียบเทียบความสูง'},
 {id:'weigh',name:'ชั่งน้ำหนัก',subtitle:'มวลเท่าเดิม น้ำหนักต่างกัน'},
 {id:'orbit',name:'วงโคจร',subtitle:'ความเร็วเปลี่ยน เส้นทางเปลี่ยน'},
 {id:'blackhole',name:'หลุมดำ',subtitle:'แรงดึงดูดจากมวลสูง'}
]);
export const SURFACE_IDS=['drop','jump','weigh'];
export function planetExperiment(id){return ['earth','moon','mars'].includes(id)?'drop':id==='sun'?'orbit':null}
export function surfaceMessage(kind,phase){const msg={drop:['จับลูกบอลแล้วปล่อย','สังเกตเวลาที่ลูกบอลตก','แรงโน้มถ่วงมาก วัตถุตกเร็วกว่า'],jump:['จับนักบินแล้วปล่อย','สังเกตความสูงของนักบิน','แรงโน้มถ่วงน้อย กระโดดได้สูงกว่า'],weigh:['ลากกล่องไปวางบนเครื่องชั่ง','สังเกตค่าที่เครื่องชั่งวัดได้','มวลเท่าเดิม แต่น้ำหนักต่างกัน']};return (msg[kind]||msg.drop)[phase==='result'?2:phase==='running'?1:0]}
