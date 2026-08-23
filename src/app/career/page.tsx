import type { Metadata } from 'next';

import { CareerList } from '@/components/career';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Career',
};

export default function CareerPage() {
  return (
    <div className="container">
      <Section title="Career & Works">
        <CareerList />
      </Section>
    </div>
  );
}
