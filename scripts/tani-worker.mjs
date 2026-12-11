import init,{recognizeBytes} from './shazamio-core.js';
self.onmessage=async ({data})=>{
  try {
    await init();
    const signatures=recognizeBytes(new Uint8Array(data));
    try {
      const signature=signatures[0];
      self.postMessage(signature?{uri:signature.uri,samplems:signature.samplems}:null);
    } finally { for(const signature of signatures)signature.free(); }
  } catch {self.postMessage({error:true});}
};
