export const FIELD_KEYS=["lengthM", "gravity", "angleDeg", "massKg"];
export const OUTPUT_KEYS=["period", "frequency", "maxSpeed", "height", "energy"];
export const OUTPUT_UNITS=["s", "Hz", "m/s", "m", "J"];
export const DEFAULTS:number[]=[1, 9.81, 30, 0.5];
export const MINS:number[]=[0.01, 0.1, 0, 0.001];
export const MAXS:number[]=[100, 100, 179, 1000];
export function validate(v:number[]):void{ if(v.length!==4) throw new Error("need 4 inputs");
 v.forEach((x,i)=>{ if(!Number.isFinite(x)||x<MINS[i]||x>MAXS[i]) throw new Error("input out of range: "+FIELD_KEYS[i]); }); }
export function calculate(v:number[]):number[]{ validate(v); const th=v[2]*Math.PI/180; const p=2*Math.PI*Math.sqrt(v[0]/v[1])*(1+th*th/16); const h=v[0]*(1-Math.cos(th)); return [p,1/p,Math.sqrt(2*v[1]*v[0]*(1-Math.cos(th))),h,v[3]*v[1]*h]; }
export function demoValues():number[]{ return calculate(DEFAULTS); }
export function inputMap(v:number[]):Record<string,number>{ const m:Record<string,number>={}; FIELD_KEYS.forEach((k,i)=>m[k]=v[i]); return m; }
export function valuesFromObject(m:Record<string,unknown>):number[]{ const v=FIELD_KEYS.map(k=>Number(m[k])); validate(v); return v; }
