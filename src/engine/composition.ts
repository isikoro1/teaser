export type Project = {title:string; copy:string; portrait:boolean; template:'cinematic'|'minimal'};
export const DURATION=15;
export const FPS=30;
export const dimensions=(p:Project)=>p.portrait?[720,1280] as const:[1280,720] as const;
export function sceneAt(t:number,count:number){
 if(t<3)return {kind:'intro' as const,index:0,progress:Math.max(0,t/3)};
 if(t>=12)return {kind:'outro' as const,index:0,progress:Math.min(1,(t-12)/3)};
 const n=Math.max(1,count), position=(t-3)/9*n;
 return {kind:'showcase' as const,index:Math.min(n-1,Math.floor(position)),progress:position%1};
}
