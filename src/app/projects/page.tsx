import type { Metadata } from 'next';

import { ProjectsList } from '@/components/projects';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Projects',
};

export default function ProjectsPage() {
  return (
    <div className="container">
      <Section title="Projects & Crafts">
        <ProjectsList />
      </Section>
    </div>
  );
}
