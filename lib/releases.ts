import {cache} from 'react';
import {site,type Release} from '../config/site';
type Remote = {tag_name:string;published_at:string;assets:{name:string;browser_download_url:string;size:number;digest?:string}[]};
export const releases = cache(async ():Promise<Release[]> => {
 try {
  const r = await fetch(`https://api.github.com/repos/${site.repo}/releases?per_page=3`,{cache:'force-cache',signal:AbortSignal.timeout(5000)});
  if(!r.ok) return site.fallback;
  const data:Remote[] = await r.json();
  return data.length ? data.map(x=>({version:x.tag_name,date:x.published_at,assets:x.assets.filter(a=>/\.apk$/i.test(a.name)).map(a=>({name:a.name,url:a.browser_download_url,size:a.size,sha256:a.digest?.match(/^sha256:([a-f0-9]{64})$/i)?.[1]}))})) : site.fallback;
 } catch {return site.fallback;}
});
