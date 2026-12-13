import PageShell from '@/components/PageShell';
import { pageMetadata } from '@/lib/seo';
import ProjectBrief from './ProjectBrief';

export const metadata = pageMetadata({
  title: 'Start a project - Edith Studio',
  description: 'Tell Edith Studio what you’re building and when you need it. Draft a project brief or schedule a call to discuss scope, timing and cost.',
  path: '/start-a-project',
});

export default function Page() {
  return (
    <PageShell slug="start-a-project">
      <ProjectBrief />
    </PageShell>
  );
}
