import {orbit,setVelocity,step,recommendedStep,norm,sub} from './gravity-physics.js';
export const CAMPAIGN=[
 {mode:'orbit',title:'สร้างวงโคจรให้โลก',target:'โลก',goal:'เลือกความเร็วที่ทำให้โลกโคจรรอบดวงอาทิตย์ได้เกือบกลม',hint:'ถ้าช้าเกินไป โลกจะตกเข้าใกล้ดวงอาทิตย์',choices:[.65,1,1.5],correct:1,points:100},
 {mode:'escape',title:'หลุดพ้นแรงโน้มถ่วง',target:'โลก',goal:'ส่งวัตถุให้หลุดพ้นจากแรงดึงดูดของดวงอาทิตย์',hint:'ความเร็วหลุดพ้นสูงกว่าความเร็ววงโคจรกลมประมาณ 1.414 เท่า',choices:[.8,1.15,1.5],correct:2,points:150},
 {mode:'moon',title:'รักษาวงโคจรดวงจันทร์',target:'ดวงจันทร์',goal:'เลือกความเร็วที่ช่วยให้ดวงจันทร์รักษาวงโคจรเกือบกลมรอบโลก',hint:'มวลของโลกและระยะห่างกำหนดความเร็วที่เหมาะสม',choices:[.7,1.4,1],correct:2,points:200},
 {mode:'blackhole',title:'โคจรรอบหลุมดำ',target:'ดาวเคราะห์น้อย',goal:'จัดความเร็วให้วัตถุโคจรเกือบกลมรอบหลุมดำในแบบจำลองนิวตัน',hint:'วัตถุมวลสูงต้องใช้ความเร็ววงโคจรมากขึ้นที่ระยะเท่ากัน',choices:[1,.55,1.6],correct:0,points:250}
];
export function feedback(o){if(!o)return 'วัตถุชนหรือหายไปจากการทดลอง';if(!o.bound)return 'วัตถุมีพลังงานมากพอที่จะหลุดพ้น';if(o.ecc<.15)return 'วงโคจรเกือบกลม';return 'วงโคจรยังรีมาก ลองปรับความเร็วใหม่'}
export function sampleTrajectory(b,p){const q=structuredClone([p,b]),o=orbit(b,p),points=[],localPeriod=2*Math.PI*Math.sqrt(o.r**3/(39.47841760435743*(b.m+p.m))),base=o.bound?Math.min(o.period,localPeriod*1.5,5):Math.min(2,localPeriod);let t=0;for(let i=0;i<=160;i++){if(q.length<2)break;const d=sub(q[1].p,q[0].p);if(norm(d)>o.r*5)break;points.push(d.map((x,j)=>x+p.p[j]));const end=base*(i+1)/160;let n=0;while(t<end&&n++<64){let h=Math.min(end-t,recommendedStep(q,base/960));step(q,h);t+=h;if(q.length<2)break}if(n>=64)break}return points}
