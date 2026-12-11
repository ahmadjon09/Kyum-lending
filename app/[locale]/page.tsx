import {Landing} from '../../components/landing';
import {meta} from '../../lib/seo';
import type {Locale} from '../../config/site';
type Props={params:Promise<{locale:Locale}>};
export async function generateMetadata({params}:Props){return meta((await params).locale)}
export default async function Page({params}:Props){return <Landing l={(await params).locale}/>}
