import {useEffect,useRef,useState} from 'react';
import {createRoot} from 'react-dom/client';
import {dimensions,type Project} from './engine/composition';
import {loadAsset,release,type Asset} from './engine/assets';
import {draw} from './engine/render';
import {play} from './engine/playback';
import {exportMp4} from './engine/export';
import './style.css';
function App(){
 const [p,setP]=useState<Project>({title:'YOUR PROJECT',copy:'Make them curious.',portrait:true,template:'cinematic'});
 const [assets,setAssets]=useState<Asset[]>([]),[busy,setBusy]=useState(false),[progress,setProgress]=useState(0),[error,setError]=useState(''),[output,setOutput]=useState(''),[target,setTarget]=useState('shorts');
 const canvas=useRef<HTMLCanvasElement>(null),controller=useRef<AbortController|null>(null);
 const [w,h]=dimensions(p);
 useEffect(()=>{if(canvas.current&&!busy)draw(canvas.current,p,assets,0)},[p,assets,busy]);
 useEffect(()=>()=>{if(output)URL.revokeObjectURL(output)},[output]);
 async function add(files:FileList|null){
 if(!files||!files.length)return;setBusy(true);setError('');const loaded:Asset[]=[];
 try{if(files.length+assets.length>6)throw Error('素材は最大6個です');for(const f of Array.from(files))loaded.push(await loadAsset(f));setAssets(prev=>[...prev,...loaded]);setOutput('')}
 catch(e){loaded.forEach(release);setError(String(e))}finally{setBusy(false)}
 }
 async function run(record:boolean){
 if(!canvas.current||!assets.length)return;setBusy(true);setError('');setProgress(0);setOutput('');
 const abort=new AbortController();controller.current=abort;
 try{if(record){const blob=await exportMp4(canvas.current,p,assets,abort.signal,setProgress);setOutput(URL.createObjectURL(blob))}else await play(canvas.current,p,assets,abort.signal,setProgress)}
 catch(e){if(!abort.signal.aborted)setError(String(e))}finally{controller.current=null;setBusy(false)}
 }
 function change(next:Project){setP(next);setOutput('')}
 return <main><header><strong>TEASER<span>.</span></strong><small>Make them curious.</small></header><div className="workspace"><section><h1>作品を、15秒で伝える。</h1><p>素材と投稿先を選ぶだけ。宣伝動画をブラウザで制作。</p><fieldset disabled={busy}><label className="upload">画像・動画を追加（最大6個）<input type="file" multiple accept="image/*,video/*" onChange={e=>{void add(e.target.files);e.target.value=''}}/></label><div className="assets">{assets.map((a,i)=><button type="button" key={a.url} onClick={()=>{release(a);setAssets(prev=>prev.filter(x=>x!==a));setOutput('')}}>素材 {i+1} ×</button>)}</div><label>投稿先<select value={target} onChange={e=>{const v=e.target.value;setTarget(v);change({...p,portrait:v==='shorts'||v==='x-vertical'})}}><option value="shorts">YouTube Shorts</option><option value="x-vertical">X — 縦型</option><option value="x">X — 横型</option><option value="youtube">YouTube 予告</option><option value="play">Google Play 紹介動画</option></select></label><label>作品タイトル<input maxLength={80} value={p.title} onChange={e=>change({...p,title:e.target.value})}/></label><label>キャッチコピー<input maxLength={120} value={p.copy} onChange={e=>change({...p,copy:e.target.value})}/></label><label>映像テンプレート<select value={p.template} onChange={e=>change({...p,template:e.target.value as Project['template']})}><option value="cinematic">Cinematic</option><option value="minimal">Minimal</option></select></label></fieldset><div className="actions"><button disabled={busy||!assets.length} onClick={()=>void run(false)}>プレビュー</button><button className="primary" disabled={busy||!assets.length} onClick={()=>void run(true)}>MP4出力</button>{busy&&controller.current&&<button onClick={()=>controller.current?.abort()}>中止</button>}</div><progress max={1} value={progress}/>{error&&<p role="alert">{error}</p>}{output&&<a download="teaser.mp4" href={output}>MP4を保存</a>}<small>素材はサーバーに送信されません。初期版は音声なし。</small></section><section className="preview"><canvas ref={canvas} width={w} height={h}/>{output&&<video controls playsInline src={output}/>}<small>{w} × {h} · 15 sec · MP4</small></section></div></main>
}
createRoot(document.getElementById('root')!).render(<App/>);