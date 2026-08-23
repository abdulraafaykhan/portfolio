'use client';

import { ChevronLeft, ChevronRight } from 'lucide-react';

import { PROJECTS } from '@/data';
import { usePagination } from '@/hook/use-pagination';
import { Button } from '@/components/ui/button';
import { ProjectCard } from './card';

const PER_PAGE = 10;

export function ProjectsList() {
  const { slice, previous, next, pageCount } = usePagination(
    PROJECTS.length,
    PER_PAGE
  );

  const visible = PROJECTS.slice(...slice);

  if (visible.length === 0) {
    return <p className="text-muted-foreground">No projects found.</p>;
  }

  return (
    <div className="flex flex-col gap-8">
      <div className="grid gap-5 sm:grid-cols-2">
        {visible.map((project) => (
          <ProjectCard key={project.title} project={project} />
        ))}
      </div>

      {pageCount > 1 && (
        <nav
          className="flex items-center justify-end gap-2"
          aria-label="Pagination"
        >
          <Button variant="ghost" size="sm" onClick={previous}>
            <ChevronLeft />
            Previous
          </Button>
          <Button variant="ghost" size="sm" onClick={next}>
            Next
            <ChevronRight />
          </Button>
        </nav>
      )}
    </div>
  );
}
