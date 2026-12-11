import type {MetadataRoute} from 'next';
import {site,route,locales} from '../config/site';
export const dynamic='force-static';
export default function sitemap():MetadataRoute.Sitemap{return site.origin?['','privacy','terms','download'].flatMap(page=>locales.map(l=>({url:site.origin+route(l,page),alternates:{languages:Object.fromEntries([...locales.map(x=>[x,site.origin+route(x,page)]),['x-default',site.origin+route('uz',page)]])}}))):[]}
