import {setRequestLocale} from 'next-intl/server';
import type {ReactNode} from 'react';
import localFont from 'next/font/local';
import {NextIntlClientProvider} from 'next-intl';
import {locales,type Locale} from '../../config/site';
import {copy} from '../../lib/copy';
import {Effects} from '../../components/interactive';
import '../style.css';
const manrope=localFont({src:'../manrope.woff2',display:'swap'});
export const dynamicParams=false;
export function generateStaticParams(){return locales.filter(l=>l!=='uz').map(locale=>({locale}))}
export const viewport={themeColor:'#0a0612'};
export default async function Layout({children,params}:{children:ReactNode;params:Promise<{locale:string}>}){const p=(await params).locale;const locale:Locale=p==='en'||p==='ru'?p:'uz';setRequestLocale(locale);return <html lang={locale} className={manrope.className}><body id="top"><a className="skip" href="#main">{copy[locale].skip}</a><NextIntlClientProvider locale={locale} messages={{ui:{theme:copy[locale].theme,skip:copy[locale].skip}}} timeZone="UTC"><Effects/>{children}</NextIntlClientProvider></body></html>}
