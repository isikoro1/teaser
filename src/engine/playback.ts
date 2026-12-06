import {DURATION,sceneAt,type Project} from './composition';
import {draw} from './render';
import type {Asset} from './assets';
export async function play(canvas:HTMLCanvasElement,p:Project,assets:Asset[],signal:AbortSignal,onProgress:(t:number)=>void){
 for(const a of assets)if(a.media instanceof HTMLVideoElement){a.media.pause();a.media.currentTime=0;}
 let active:HTMLVideoElement|undefined;
 try{await new Promise<void>((resolve,reject)=>{
 let raf=0;const start=performance.now();
 const cleanup=()=>{cancelAnimationFrame(raf);signal.removeEventListener('abort',abort)};
 const abort=()=>{cleanup();reject(new DOMException('Cancelled','AbortError'))};
 const tick=(now:number)=>{try{
 const t=Math.min(DURATION,(now-start)/1000),scene=sceneAt(t,assets.length),m=scene.kind==='showcase'?assets[scene.index]?.media:undefined;
 const next=m instanceof HTMLVideoElement?m:undefined;
 if(next!==active){active?.pause();active=next;if(active){active.currentTime=0;void active.play().catch(e=>{cleanup();reject(e)});}}
 draw(canvas,p,assets,t);onProgress(t/DURATION);
 if(t>=DURATION){cleanup();resolve()}else raf=requestAnimationFrame(tick);
 }catch(e){cleanup();reject(e)}};
 if(signal.aborted){abort();return}signal.addEventListener('abort',abort,{once:true});raf=requestAnimationFrame(tick);
 })}finally{active?.pause()}
}
