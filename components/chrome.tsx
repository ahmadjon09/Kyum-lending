import {ArrowDown,ArrowUp,ArrowUpRight,AudioLines} from 'lucide-react';
import {locales,route,site,type Locale} from '../config/site';
import {copy} from '../lib/copy';
import {MobileNav,Theme} from './interactive';
const ids=['features','tani','privacy','faq'];
export function Brand({l}:{l:Locale}){return <a className="brand" href={route(l)}><img src="/icon.svg" width="33" height="33" alt=""/>Kuyla<span>.</span></a>}
export function Languages({l,page=''}:{l:Locale;page?:string}){return <nav className="languages" aria-label={{uz:'Sahifa tili',en:'Page language',ru:'Язык страницы'}[l]}>{locales.map(x=><a key={x} href={route(x,page)} hrefLang={x} lang={x} aria-current={x===l?'page':undefined}>{x.toUpperCase()}</a>)}</nav>}
export function Header({l,page=''}:{l:Locale;page?:string}){const d=copy[l];const links=d.nav.map((n,i)=>({label:String(n),href:`${route(l)}#${ids[i]}`}));return <header><div className="shell header"><Brand l={l}/><nav className="desktopNav" aria-label={d.menu}>{links.map(n=><a href={n.href} key={n.href}>{n.label}</a>)}</nav><div className="headerActions"><Languages l={l} page={page}/><Theme label={d.theme}/><a className="headerDownload" href={route(l,'download')}><ArrowDown size={15}/>{d.legal[2]}</a><MobileNav label={d.menu} links={[...links,{label:String(d.legal[2]),href:route(l,'download')}]}/></div></div></header>}
export function Footer({l,page=''}:{l:Locale;page?:string}){
 const d=copy[l];
 return <footer className="siteFooter"><div className="shell footerWrap">
   <div className="footerMain"><div className="footerIntro"><Brand l={l}/><p>{d.footer}</p><a className="footerCta" href={route(l,'download')}><ArrowDown size={16}/>{d.apk}</a></div>
   <nav className="footerNav" aria-label={d.menu}><h2>Kuyla</h2>{d.nav.map((n,i)=><a key={ids[i]} href={`${route(l)}#${ids[i]}`}>{n}</a>)}</nav>
   <div className="footerNav footerResources"><h2>Android</h2><a href={route(l,'privacy')}>{d.legal[0]}</a><a href={route(l,'terms')}>{d.legal[1]}</a><Languages l={l} page={page}/></div>
   <AudioLines className="footerWave" aria-hidden="true"/>
   </div><div className="footerBase"><div><small>© {new Date().getUTCFullYear()} Kuyla</small><a href="/licenses/android-frame.txt">{{uz:'Ramka litsenziyasi',ru:'Лицензия рамки',en:'Device frame license'}[l]}</a></div><div><a className="vebox" href="http://vebox.uz">by <strong>vebox</strong><ArrowUpRight size={13}/></a><a className="footerTop" href="#top" aria-label={d.top}><ArrowUp size={16}/></a></div></div>
 </div></footer>;
}
