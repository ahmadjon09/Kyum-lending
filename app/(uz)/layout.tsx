import type {ReactNode} from 'react';
import Layout from '../[locale]/layout';
export default function UzbekLayout({children}:{children:ReactNode}){return <Layout params={Promise.resolve({locale:'uz'})}>{children}</Layout>}
