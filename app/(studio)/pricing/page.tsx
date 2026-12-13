import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import Pricing from './Pricing';

export const metadata = pageMetadata({
  title: 'Project pricing and packages | Edith Studio',
  description: 'Compare starting prices, timelines and deliverables for a landing page, a business website or a custom product experience.',
  path: '/pricing',
});

export default function Page() {
  return <PageShell slug="pricing"><Pricing /></PageShell>;
}
