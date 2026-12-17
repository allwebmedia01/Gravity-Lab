export const SPEED_MULTIPLIERS=[.5,1,2,4];
export function speedIndex(n){return Math.max(0,Math.min(3,Number.isFinite(n)?Math.round(n):1))}
export function moveRate(level,overview,xr){return (overview?(xr?3.8:8):(xr?.8:3))*SPEED_MULTIPLIERS[speedIndex(level)]}
export function buttonEdges(previous,next){return Object.fromEntries(Object.keys(next).map(k=>[k,!!next[k]&&!previous[k]]))}
