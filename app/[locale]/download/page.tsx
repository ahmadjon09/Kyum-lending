import {Inner} from '../../../components/inner';
import {meta} from '../../../lib/seo';
import type {Locale} from '../../../config/site';
type Props={params:Promise<{locale:Locale}>};
export async function generateMetadata({params}:Props){return meta((await params).locale,'download')}
export default async function Page({params}:Props){return <Inner l={(await params).locale} page="download"/>}
