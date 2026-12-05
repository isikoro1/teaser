export type Asset={url:string;media:HTMLImageElement|HTMLVideoElement};
export async function loadAsset(file:File):Promise<Asset>{
 if(!/^(image|video)\//.test(file.type)||file.type==='image/svg+xml'||file.size>50*1024*1024)throw Error('画像・動画（SVG以外、50MB以下）を選択してください。');
 const url=URL.createObjectURL(file);
 try{
 const media=file.type.startsWith('image/')?new Image():document.createElement('video');
 await new Promise<void>((resolve,reject)=>{
 const timer=setTimeout(()=>reject(Error('素材の読み込みがタイムアウトしました')),15000);
 const done=()=>{clearTimeout(timer);resolve()};
 const fail=()=>{clearTimeout(timer);reject(Error('素材を読み込めません'))};
 media.onerror=fail;
 if(media instanceof HTMLVideoElement){media.muted=true;media.playsInline=true;media.preload='auto';media.loop=true;media.onloadeddata=done;}else media.onload=done;
 media.src=url;
 });
 return {url,media};
 }catch(e){URL.revokeObjectURL(url);throw e;}
}
export function release(a:Asset){if(a.media instanceof HTMLVideoElement){a.media.pause();a.media.removeAttribute('src');a.media.load()}URL.revokeObjectURL(a.url)}
