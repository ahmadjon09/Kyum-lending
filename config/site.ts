export const locales = ['uz','ru','en'] as const;
export type Locale = typeof locales[number];
export const site = {
  origin: process.env.SITE_URL || '',
  repo: process.env.RELEASE_REPO || 'ahmadjon09/Kyum-lending',
  telegram: process.env.TELEGRAM_URL || '',
  fallback: [] as Release[],
};
export type Release = {version:string; date:string; assets:{name:string; url:string; size:number; sha256?:string}[]};
export const route = (locale:Locale, page = '') => `${locale==='uz'?'':'/'+locale}/${page ? page+'/' : ''}`;
