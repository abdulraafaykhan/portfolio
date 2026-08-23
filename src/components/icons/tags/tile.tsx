import { TAGS } from '@/data';
import { cn } from '@/lib/utils';

export function TagTile({ name }: { name: string }) {
  const tag = TAGS[name];

  if (!tag) return null;

  return (
    <span
      aria-hidden="true"
      className={cn(
        'flex h-4 w-4 shrink-0 items-center justify-center rounded-[4px] text-[8px] font-bold leading-none',
        tag.textDark ? 'text-black' : 'text-white'
      )}
      style={{ backgroundColor: tag.color }}
    >
      {tag.short}
    </span>
  );
}
