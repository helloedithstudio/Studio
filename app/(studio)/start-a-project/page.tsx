import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import ProjectBrief from './ProjectBrief';

export const metadata = pageMetadata({
  title: 'Start a project - Edith Studio',
  description: 'Draft a short note for Kevin or choose a time to talk.',
  path: '/start-a-project',
});

export default function Page() {
  return (
    <PageShell slug="start-a-project">
      <ProjectBrief />
    </PageShell>
  );
}
