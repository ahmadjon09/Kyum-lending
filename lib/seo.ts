import type {Metadata} from 'next';
import {locales,route,site,type Locale} from '../config/site';
import {copy} from './copy';

const descriptions = {
 uz: {privacy:'Kyum tinglash tarixi, pleylistlar, sozlamalar va zaxira nusxalarini qanday saqlashi haqida bilib oling.',terms:'Kyum APK faylini yuklab olish, o‘rnatish, yangilash va musiqadan foydalanish shartlari.',download:'Android 7.0 va undan yangi qurilmalar uchun Kyum APK faylini yuklab oling. Qurilmangizga mos variantni tanlang.'},
 ru: {privacy:'Узнайте, как Kyum хранит историю прослушиваний, плейлисты, настройки и резервные копии.',terms:'Условия использования Kyum: скачивание APK, установка, обновление и правила использования музыки.',download:'Скачайте Kyum APK для Android 7.0 и новее. Выберите сборку для своего устройства и следуйте инструкции.'},
 en: {privacy:'Learn how Kyum stores your listening history, playlists, settings and backups on Android.',terms:'Read the Kyum terms for APK downloads, installation, updates and using music in the app.',download:'Get the Kyum APK for Android 7.0 or newer. Choose a build for your device and follow the installation guide.'},
};
const ogLocales={uz:'uz_UZ',en:'en_US',ru:'ru_RU'};
export function meta(l:Locale,page=''):Metadata{
 const d=copy[l];
 const label={privacy:d.legal[0],terms:d.legal[1],download:d.legal[2]}[page];
 const title=label?`${label} | Kyum`:d.title;
 const description=descriptions[l][page as keyof typeof descriptions[Locale]]??d.desc;
 const url=site.origin+route(l,page);
 const image={url:`/og/${l}.webp`,width:1200,height:630,alt:`Kyum — ${d.headline} ${d.accent}`};
 return {
  ...(site.origin?{metadataBase:new URL(site.origin)}:{}),title,description,applicationName:'Kyum',
  alternates:{canonical:url,languages:Object.fromEntries([...locales.map(x=>[x,site.origin+route(x,page)]),['x-default',site.origin+route('uz',page)]])},
  robots:{index:true,follow:true,googleBot:{index:true,follow:true,'max-image-preview':'large','max-snippet':-1,'max-video-preview':-1}},
  openGraph:{title,description,url,siteName:'Kyum',locale:ogLocales[l],alternateLocale:locales.filter(x=>x!==l).map(x=>ogLocales[x]),type:'website',...(site.origin?{images:[image]}:{})},
  twitter:{card:'summary_large_image',title,description,...(site.origin?{images:[{url:image.url,alt:image.alt}]}:{})},
  icons:'/icon.svg',manifest:'/manifest.webmanifest',
 };
}
export function schema(x:object){return JSON.stringify({'@context':'https://schema.org',...x}).replace(/</g,'\\u003c')}
