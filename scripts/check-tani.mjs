import assert from 'node:assert/strict';
import {onRequestGet,onRequestPost} from '../functions/api/tani.js';
const req=(body,headers={})=>new Request('https://kuyla.test/api/tani',{method:'POST',headers:{'Content-Type':'application/json',...headers},body:JSON.stringify(body)});
const payload={uri:'data:audio/vnd.shazam.sig;base64,YWJj',samplems:7000};
assert.equal((await onRequestPost({request:req({})})).status,400);
assert.equal((await onRequestPost({request:req(payload,{Origin:'https://other.test'})})).status,403);
assert.equal((await onRequestPost({request:req({uri:'a'.repeat(160000)})})).status,413);
assert.equal((await onRequestGet({request:new Request('https://kuyla.test/api/tani?cover=https://example.org/a.png')})).status,400);
const original=globalThis.fetch;
try {
  globalThis.fetch=async (url,options)=>{
    assert.equal(new URL(url).hostname,'amp.shazam.com');
    assert.match(new URL(url).pathname,/\/GB\/iphone\/-\/tag\//);
    assert.equal(options.headers['X-Shazam-Platform'],'IPHONE');
    assert.deepEqual(JSON.parse(options.body).signature,payload);
    return Response.json({matches:[{}],track:{title:'Test track',subtitle:'Test artist',images:{coverart:'https://is1-ssl.mzstatic.com/cover.jpg'}}});
  };
  const result=await (await onRequestPost({request:req(payload)})).json();
  assert.equal(result.track.title,'Test track');
  assert.ok(result.track.cover.startsWith('/api/tani?cover='));
  globalThis.fetch=async()=>Response.json({matches:[]});
  assert.deepEqual(await (await onRequestPost({request:req(payload)})).json(),{track:null});
  globalThis.fetch=async()=>new Response(null,{status:429});
  const unavailable=await onRequestPost({request:req(payload)});
  assert.equal(unavailable.status,503);
  assert.match((await unavailable.json()).requestId,/^[0-9a-f-]+$/i);
  globalThis.fetch=async()=>Response.json({error:'upstream error'});
  assert.equal((await onRequestPost({request:req(payload)})).status,503);
} finally {globalThis.fetch=original;}
console.log('Tani: input limits, match, artwork URL, no match, and upstream errors OK (mocked upstream).');
