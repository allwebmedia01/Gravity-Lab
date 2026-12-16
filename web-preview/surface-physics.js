// Rounded representative surface gravity; NASA NSSDC fact sheets. Local constant-g, no drag.
export const SURFACES=[
 {id:'earth',name:'โลก',g:9.8,texture:'2k_earth_daymap.jpg',color:0x62bfdf},
 {id:'moon',name:'ดวงจันทร์',g:1.62,texture:'2k_moon.jpg',color:0xc8d4de},
 {id:'mars',name:'ดาวอังคาร',g:3.73,texture:'2k_mars.jpg',color:0xe99568}
];
export const DROP_HEIGHT=2,JUMP_SPEED=3,WEIGH_MASS=2,PAIR_MASSES=[1,5];
export function outcome(g,kind){return kind==='weigh'?{duration:.75,peak:0}:kind==='jump'?{duration:2*JUMP_SPEED/g,peak:JUMP_SPEED**2/(2*g)}:{duration:Math.sqrt(2*DROP_HEIGHT/g),peak:DROP_HEIGHT}}
export function heightAt(g,kind,t){if(kind==='weigh')return 0;const o=outcome(g,kind);t=Math.max(0,Math.min(t,o.duration));return Math.max(0,kind==='jump'?JUMP_SPEED*t-g*t*t/2:DROP_HEIGHT-g*t*t/2)}
export const weight=(mass,g)=>mass*g;
