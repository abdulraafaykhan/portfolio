import type { Metadata } from 'next';

import { ContactForm } from '@/components/contact/form';
import { Section } from '@/components/ui/section';

export const metadata: Metadata = {
  title: 'Contact',
};

export default function ContactPage() {
  return (
    <div className="container">
      <Section
        title="Contact me"
        subtitle="Reach out with questions, inquiries or collaborations. I am open to new opportunities and will reply as soon as possible."
      >
        <ContactForm />
      </Section>
    </div>
  );
}
