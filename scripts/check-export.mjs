import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
for(const locale of ['uz','ru','en']){
  for(const page of ['','download','privacy','terms']){
    const base=[locale==='uz'?'':locale,page].filter(Boolean).join('/');
    const html=readFileSync(`out/${base?base+'/':''}index.html`,'utf8');
    assert.ok(html.includes(`<html lang="${locale}"`));
    assert.equal(html.match(/<h1[ >]/g)?.length,1);
    for(const tag of ['uz','ru','en','x-default'])assert.ok(html.includes(`hrefLang="${tag}"`));
    const [structured]=[...html.matchAll(/<script type="application\/ld\+json">(.*?)<\/script>/gs)].map(m=>JSON.parse(m[1]));
    assert.ok(structured);
    if(!page){assert.equal(structured['@graph'].find(x=>x['@type']==='FAQPage').mainEntity.length,10);assert.ok(!html.includes('aggregateRating'));}
  }
  console.log(`${locale}: 4 static pages, language alternates and parseable JSON-LD`);
}
assert.ok(readFileSync('out/404.html','utf8').includes('Sahifa topilmadi'));
