import {FPS,type Project} from './composition';
import {play} from './playback';
import type {Asset} from './assets';
export async function exportMp4(canvas:HTMLCanvasElement,p:Project,assets:Asset[],signal:AbortSignal,onProgress:(n:number)=>void){
 const mime=typeof MediaRecorder!=='undefined'&&['video/mp4;codecs=avc1.42001f','video/mp4'].find(x=>MediaRecorder.isTypeSupported(x));
 if(!mime||!canvas.captureStream)throw Error('このブラウザはMP4録画に未対応です。別のブラウザでお試しください。');
 const stream=canvas.captureStream(FPS);
 try{
 const recorder=new MediaRecorder(stream,{mimeType:mime,videoBitsPerSecond:5_000_000});
 const chunks:Blob[]=[];
 const result=new Promise<Blob>((resolve,reject)=>{recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data)};recorder.onerror=()=>reject(Error('録画に失敗しました'));recorder.onstop=()=>resolve(new Blob(chunks,{type:recorder.mimeType}))});
 // Attach rejection handler immediately, including during playback.
 void result.catch(()=>{});
 recorder.start();
 try{await play(canvas,p,assets,signal,onProgress)}finally{if(recorder.state!=='inactive')recorder.stop()}
 const blob=await result;if(!blob.size||!blob.type.startsWith('video/mp4'))throw Error('MP4の生成に失敗しました');
 return blob;
 }finally{stream.getTracks().forEach(t=>t.stop())}
}
