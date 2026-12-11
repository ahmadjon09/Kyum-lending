import createNextIntlPlugin from 'next-intl/plugin';
const config = {output:'export', trailingSlash:true, images:{unoptimized:true}, allowedDevOrigins:['*.e2b.app'], experimental:{cpus:2}};
export default createNextIntlPlugin()(config);
