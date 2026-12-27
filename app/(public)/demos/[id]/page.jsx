import DemoDetail from '@/views/DemoDetail';
import { DEMOS } from '@/config/demos';

export function generateStaticParams() { return DEMOS.map(({ id }) => ({ id })); }
export default function Page({ params }) { return <DemoDetail id={params.id} />; }
