import type { Metadata } from 'next';

import { EducationList } from '@/components/education';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Education',
};

export default function EducationPage() {
  return (
    <div className="container">
      <Section title="Education & Studies">
        <EducationList />
      </Section>
    </div>
  );
}
