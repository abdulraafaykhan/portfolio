import { ArrowUpRight } from 'lucide-react';

import type { Company } from '@/types';

export function CareerItem({ company }: { company: Company }) {
  return (
    <article className="flex flex-col gap-4 border-b py-8 first:pt-0 last:border-b-0">
      <header className="flex flex-wrap items-center gap-3">
        <a
          href={company.link}
          target="_blank"
          rel="noopener noreferrer"
          className="text-xl font-semibold tracking-tight underline-offset-4 hover:underline"
        >
          {company.company}
        </a>
        {company.badges.map((badge) => (
          <span
            key={badge}
            className="rounded-full border px-2.5 py-0.5 text-xs font-medium text-muted-foreground"
          >
            {badge}
          </span>
        ))}
      </header>

      {company.jobs.map((job) => (
        <div key={`${job.title}-${job.start}`} className="flex flex-col gap-2">
          <div className="flex flex-wrap items-baseline justify-between gap-2">
            <h3 className="font-medium">{job.title}</h3>
            <p className="font-mono text-xs text-muted-foreground">
              {job.start} &mdash; {job.end}
            </p>
          </div>
          <ul className="flex flex-col gap-1.5">
            {job.description.map((bullet) => (
              <li
                key={bullet}
                className="flex gap-2 text-sm leading-6 text-muted-foreground"
              >
                <span aria-hidden="true">&#8227;</span>
                {bullet}
              </li>
            ))}
          </ul>
        </div>
      ))}

      <a
        href={company.link}
        target="_blank"
        rel="noopener noreferrer"
        className="inline-flex w-fit items-center gap-1 text-sm font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
      >
        View more
        <ArrowUpRight className="h-4 w-4" />
      </a>
    </article>
  );
}
