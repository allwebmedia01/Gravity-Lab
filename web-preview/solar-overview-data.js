// Illustrative circular overview only; physical experiments retain Newtonian integration.
export const PLANETS=[
 ['mercury',.387,.24085,.18],['venus',.723,.6152,.27],['earth',1,1,.29],['mars',1.524,1.8808,.22],
 ['jupiter',5.203,11.862,.68],['saturn',9.537,29.457,.55],['uranus',19.19,84.017,.39],['neptune',30.07,164.79,.37]
].map(([id,au,period,size],i)=>({id,au,period,size,radius:2.1+i*1.36,phase:.25+i*2.399963}));
export const OUTER_RADIUS=PLANETS.at(-1).radius+1;
export const overviewPosition=(p,years)=>{const angle=p.phase+2*Math.PI*years/p.period;return [p.radius*Math.cos(angle),0,p.radius*Math.sin(angle)]};
export function overviewCamera(aspect){const v=Math.PI*57/360,h=Math.atan(Math.tan(v)*Math.max(.25,aspect));const distance=OUTER_RADIUS/Math.sin(Math.min(v,h))*1.22;return [0,distance*.69,distance*Math.sqrt(1-.69**2)]}
