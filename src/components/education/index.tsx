import { CERTIFICATIONS, EDUCATION } from '@/data';
import { EducationItem } from './item';

export function EducationList() {
  return (
    <div className="flex flex-col">
      {EDUCATION.map((institution) => (
        <EducationItem key={institution.institution} institution={institution} />
      ))}

      <section className="flex flex-col gap-3 py-8">
        <h2 className="text-xl font-semibold tracking-tight">
          Certifications
        </h2>
        <ul className="flex flex-col gap-1.5">
          {CERTIFICATIONS.map((certification) => (
            <li
              key={certification.name}
              className="flex gap-2 text-sm leading-6 text-muted-foreground"
            >
              <span aria-hidden="true">&#8227;</span>
              {certification.name}
              <span className="text-muted-foreground/70">
                ({certification.issuer})
              </span>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
