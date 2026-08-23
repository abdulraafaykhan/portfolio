import { ArrowUpRight, Github } from 'lucide-react';

import type { Project } from '@/types';
import { TagTile } from '@/components/icons/tags/tile';

export function ProjectCard({ project }: { project: Project }) {
  const primaryLink = project.preview ?? project.github;

  return (
    <article className="group overflow-hidden rounded-xl border bg-card">
      <div className="flex aspect-[16/8] items-center justify-center overflow-hidden border-b bg-muted/40">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={project.image}
          alt=""
          loading="lazy"
          className="h-full w-full object-cover"
        />
      </div>
      <div className="flex flex-col gap-3 p-5">
        {primaryLink ? (
          <a
            href={primaryLink}
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold tracking-tight underline-offset-4 hover:underline"
          >
            {project.title}
          </a>
        ) : (
          <h2 className="font-semibold tracking-tight">{project.title}</h2>
        )}
        <p className="text-sm leading-6 text-muted-foreground">
          {project.description}
        </p>
        <ul className="flex flex-wrap gap-1.5 pt-1">
          {project.tags.map((tag) => (
            <li
              key={tag}
              className="inline-flex items-center gap-1.5 rounded-full border px-2 py-0.5 text-xs text-muted-foreground"
            >
              <TagTile name={tag} />
              {tag}
            </li>
          ))}
        </ul>
        {(project.github || project.preview) && (
          <div className="flex items-center gap-4 pt-1 text-sm">
            {project.github && (
              <a
                href={project.github}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                <Github />
                GitHub
              </a>
            )}
            {project.preview && (
              <a
                href={project.preview}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1 font-medium text-muted-foreground underline-offset-4 hover:text-foreground hover:underline"
              >
                Preview
                <ArrowUpRight className="h-4 w-4" />
              </a>
            )}
          </div>
        )}
      </div>
    </article>
  );
}
