const limit = 150_000;
const noStore = {'Cache-Control':'no-store'};
const json = (body, status=200) => Response.json(body,{status,headers:noStore});
const artwork = /^is[1-5]-ssl\.mzstatic\.com$/i;

export async function onRequestPost({request}) {
  const origin = request.headers.get('Origin');
  if (origin && origin !== new URL(request.url).origin) return json({error:'origin'},403);
  if (!/^application\/json(?:;|$)/i.test(request.headers.get('Content-Type') || '')) return json({error:'type'},415);
  if (Number(request.headers.get('Content-Length')) > limit) return json({error:'size'},413);
  let data;
  try {
    const buffer = new Uint8Array(limit);
    const reader = request.body.getReader();
    let size=0;
    for (;;) {
      const {done,value}=await reader.read();
      if (done) break;
      if (size+value.length>limit) {await reader.cancel();return json({error:'size'},413);}
      buffer.set(value,size);size+=value.length;
    }
    data=JSON.parse(new TextDecoder().decode(buffer.subarray(0,size)));
  } catch {return json({error:'invalid'},400);}
  const {uri,samplems}=data || {};
  if(typeof uri!=='string'||!/^data:audio\/vnd\.shazam\.sig;base64,[A-Za-z0-9+/]+={0,2}$/.test(uri)||!Number.isInteger(samplems)||samplems<1000||samplems>15000)return json({error:'invalid'},400);
  const now=Date.now();
  const endpoint=`https://amp.shazam.com/discovery/v5/en-US/US/web/-/tag/${crypto.randomUUID()}/${crypto.randomUUID()}?sync=true&webv3=true&sampling=true&shazamapiversion=v3`;
  try {
    const response=await fetch(endpoint,{method:'POST',redirect:'error',headers:{'Content-Type':'application/json','Accept':'application/json'},signal:AbortSignal.timeout(9000),body:JSON.stringify({timezone:'UTC',timestamp:now,signature:{uri,samplems,timestamp:now},context:{},geolocation:{}})});
    if(!response.ok)return json({error:'upstream'},502);
    const {track,matches}=await response.json();
    if(!matches?.length||typeof track?.title!=='string')return json({track:null});
    let cover;
    try {
      const url=new URL(track.images?.coverart);
      if(url.protocol==='https:'&&artwork.test(url.host)&&!url.username&&!url.password)cover='/api/tani?cover='+encodeURIComponent(url.href);
    } catch {}
    return json({track:{title:track.title.slice(0,200),artist:typeof track.subtitle==='string'?track.subtitle.slice(0,200):'',cover}});
  } catch {return json({error:'upstream'},502);}
}

export async function onRequestGet({request}) {
  let url;
  try {url=new URL(new URL(request.url).searchParams.get('cover'));} catch {return new Response(null,{status:400});}
  if(url.protocol!=='https:'||!artwork.test(url.host)||url.username||url.password||url.href.length>1000)return new Response(null,{status:400});
  try {
    const res=await fetch(url,{redirect:'error',signal:AbortSignal.timeout(5000)});
    const type=res.headers.get('Content-Type')?.split(';')[0];
    if(!res.ok||!['image/jpeg','image/png','image/webp','image/avif'].includes(type))return new Response(null,{status:404});
    return new Response(res.body,{headers:{'Content-Type':type,'Cache-Control':'public, max-age=86400','X-Content-Type-Options':'nosniff'}});
  } catch {return new Response(null,{status:502});}
}
