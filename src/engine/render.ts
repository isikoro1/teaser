import {sceneAt,type Project} from './composition';
import type {Asset} from './assets';
export function draw(canvas:HTMLCanvasElement,p:Project,assets:Asset[],t:number){
 const c=canvas.getContext('2d');if(!c)throw Error('Canvas unavailable');
 const w=canvas.width,h=canvas.height,s=Math.min(w,h),scene=sceneAt(t,assets.length),accent=p.template==='cinematic'?'#80e5dd':'#d7d7e0';
 c.fillStyle='#101218';c.fillRect(0,0,w,h);
 const g=c.createRadialGradient(w*.5,h*.42,0,w*.5,h*.42,h*.7);g.addColorStop(0,p.template==='cinematic'?'#254a55':'#32323c');g.addColorStop(1,'#101218');c.fillStyle=g;c.fillRect(0,0,w,h);
 const text=(v:string,y:number,size:number,color:string)=>{c.fillStyle=color;c.font='600 '+size+'px system-ui,sans-serif';c.textAlign='center';c.textBaseline='middle';c.fillText(v,w/2,y,w*.88)};
 const fade=Math.min(1,scene.progress*8+0.12,(1-scene.progress)*10+.12);
 c.save();c.globalAlpha=fade;
 if(scene.kind==='showcase'&&assets.length){
 const m=assets[scene.index].media;
 const mw=m instanceof HTMLVideoElement?m.videoWidth:m.naturalWidth,mh=m instanceof HTMLVideoElement?m.videoHeight:m.naturalHeight;
 if(mw&&mh){const scale=Math.min(w*.88/mw,h*.64/mh)*(1+scene.progress*.035),dw=mw*scale,dh=mh*scale;c.drawImage(m,(w-dw)/2,(h-dh)/2-h*.045,dw,dh);}
 text(p.copy,h*.88,s*.047,'#fff');
 }else{
 text(scene.kind==='outro'?'DISCOVER MORE':'INTRODUCING',h*.36,s*.026,accent);
 text(p.title||'YOUR PROJECT',h*.48,s*.105,'#fff');
 text(p.copy,h*.59,s*.045,'#d5d9e0');
 }
 c.restore();c.fillStyle=accent;c.fillRect(w*.08,h*.94,w*.84*Math.max(0,Math.min(1,t/15)),3);
}
