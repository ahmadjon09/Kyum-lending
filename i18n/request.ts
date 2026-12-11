import {getRequestConfig} from 'next-intl/server';
import {copy} from '../lib/copy';
export default getRequestConfig(async ({requestLocale})=>{const requested=await requestLocale;const locale=requested==='ru'||requested==='en'?requested:'uz';return {locale,messages:{ui:{theme:copy[locale].theme,skip:copy[locale].skip}}}});
