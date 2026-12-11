import sharp from 'sharp';
import {mkdir} from 'node:fs/promises';
await mkdir('public/og',{recursive:true});
const art=await sharp('public/wave.webp').resize(550,550).toBuffer();
for(const [lang,label] of Object.entries({uz:'Musiqangiz. Reklamasiz.',en:'Your music. No interruptions.',ru:'Ваша музыка. Без рекламы.'})){
const svg=Buffer.from(`<svg width="1200" height="630" xmlns="http://www.w3.org/2000/svg"><rect width="1200" height="630" fill="#100819"/><text x="70" y="294" fill="#f5f3ff" font-family="sans-serif" font-size="143" font-weight="bold">Kuyla</text><text x="76" y="370" fill="#e6b2ff" font-family="sans-serif" font-size="31">${label}</text></svg>`);
await sharp(svg).composite([{input:art,left:610,top:40}]).webp({quality:86}).toFile(`public/og/${lang}.webp`);
}
