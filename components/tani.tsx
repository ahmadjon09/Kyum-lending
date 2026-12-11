'use client';
import {useEffect,useRef,useState} from 'react';
import {AudioLines, Music2, Square} from 'lucide-react';

type Track={title:string;artist:string;cover?:string};
export type TaniCopy={start:string; consent:string; listening:string; processing:string; stop:string; notFound:string; denied:string; unavailable:string; failed:string; catalogUnavailable:string; cancelled:string; cover:string};

async function wav(blob:Blob){
  const context=new AudioContext();
  try {
    const decoded=await context.decodeAudioData(await blob.arrayBuffer());
    const rate=16000;
    const mono=new OfflineAudioContext(1,Math.max(1,Math.ceil(decoded.duration*rate)),rate);
    const source=mono.createBufferSource();source.buffer=decoded;source.connect(mono.destination);source.start();
    const samples=(await mono.startRendering()).getChannelData(0);
    const result=new ArrayBuffer(44+samples.length*2);const v=new DataView(result);
    const text=(start:number,s:string)=>{for(let i=0;i<s.length;i++)v.setUint8(start+i,s.charCodeAt(i));};
    text(0,'RIFF');v.setUint32(4,result.byteLength-8,true);text(8,'WAVE');text(12,'fmt ');v.setUint32(16,16,true);v.setUint16(20,1,true);v.setUint16(22,1,true);v.setUint32(24,rate,true);v.setUint32(28,rate*2,true);v.setUint16(32,2,true);v.setUint16(34,16,true);text(36,'data');v.setUint32(40,samples.length*2,true);
    for(let i=0;i<samples.length;i++)v.setInt16(44+i*2,Math.max(-1,Math.min(1,samples[i]))*32767,true);
    return result;
  } finally {await context.close();}
}

function record(stream:MediaStream,signal:AbortSignal,recorder:MediaRecorder){
  return new Promise<Blob>((resolve,reject)=>{
    const chunks:Blob[]=[];
    const timeout=setTimeout(()=>{if(recorder.state!=='inactive')recorder.stop();},7000);
    const cleanup=()=>{clearTimeout(timeout);signal.removeEventListener('abort',cancel);stream.getTracks().forEach(t=>t.stop());};
    const cancel=()=>{cleanup();if(recorder.state!=='inactive')recorder.stop();reject(signal.reason);};
    signal.addEventListener('abort',cancel,{once:true});
    recorder.ondataavailable=e=>{if(e.data.size)chunks.push(e.data);};
    recorder.onstop=()=>{cleanup();resolve(new Blob(chunks,{type:recorder.mimeType}));};
    recorder.onerror=()=>{cleanup();reject(Error('recorder'));};
    try {recorder.start();} catch (error) {cleanup();reject(error);}
  });
}
function fingerprint(buffer:ArrayBuffer,signal:AbortSignal){
  return new Promise<{uri:string;samplems:number}|null>((resolve,reject)=>{
    signal.throwIfAborted();
    const worker=new Worker('/tani/worker.mjs',{type:'module'});
    const timeout=setTimeout(()=>fail(Error('timeout')),10000);
    function cleanup(){worker.terminate();clearTimeout(timeout);signal.removeEventListener('abort',cancel);}
    function fail(error:unknown){cleanup();reject(error);}
    function cancel(){fail(signal.reason);}
    signal.addEventListener('abort',cancel,{once:true});
    worker.onerror=fail;
    worker.onmessage=({data})=>{if(data?.error){fail(Error('fingerprint'));return;}cleanup();resolve(data);};
    worker.postMessage(buffer,[buffer]);
  });
}

export function Tani({copy:d}:{copy:TaniCopy}){
  const [state,setState]=useState<keyof TaniCopy>('start');
  const [track,setTrack]=useState<Track|null>(null);
  const [coverFailed,setCoverFailed]=useState(false);
  const run=useRef<AbortController|null>(null);
  useEffect(()=>()=>run.current?.abort(),[]);
  async function listen(){
    if(run.current){run.current.abort();run.current=null;setState('cancelled');return;}
    if(!navigator.mediaDevices?.getUserMedia||!window.MediaRecorder||!window.AudioContext){setState('unavailable');return;}
    const controller=new AbortController();run.current=controller;const {signal}=controller;
    setTrack(null);setCoverFailed(false);setState('listening');
    let stream:MediaStream|undefined;
    try {
      stream=await navigator.mediaDevices.getUserMedia({audio:{echoCancellation:false,noiseSuppression:false,autoGainControl:false}});
      signal.throwIfAborted();
      const blob=await record(stream,signal,new MediaRecorder(stream));
      setState('processing');
      const signature=await fingerprint(await wav(blob),signal);
      if(!signature){setState('notFound');return;}
      const response=await fetch('/api/tani',{method:'POST',headers:{'Content-Type':'application/json'},body:JSON.stringify(signature),signal});
      if([502,503,504].includes(response.status)){setState('catalogUnavailable');return;}
      if(!response.ok)throw Error('recognition');
      const result=await response.json();
      setTrack(result.track);setState(result.track?'start':'notFound');
    } catch(error) {
      if(!signal.aborted)setState(error instanceof DOMException&&['NotAllowedError','NotFoundError','NotReadableError','SecurityError'].includes(error.name)?'denied':'failed');
    } finally {stream?.getTracks().forEach(t=>t.stop());if(run.current===controller)run.current=null;}
  }
  const busy=state==='listening'||state==='processing';
  return <div className="taniDemo"><button className="orb" data-listening={state==='listening'} aria-label={busy?d.stop:d.start} onClick={listen}>{busy?<Square size={28}/>:<AudioLines size={42}/>}</button><div className="taniStatus" aria-live="polite">{track?<article className="taniTrack">{track.cover&&!coverFailed?<img src={track.cover} width="64" height="64" alt={d.cover} onError={()=>setCoverFailed(true)}/>:<Music2 aria-hidden="true" size={30}/>}<div><strong>{track.title}</strong><span>{track.artist}</span></div></article>:d[state]}</div><small>{d.consent}</small></div>;
}
