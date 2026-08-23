'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';

import { AVATAR } from '@/data';
import { NAV_ITEMS } from '@/constants';
import { ModeToggle } from '@/components/mode-toggle';
import { cn } from '@/lib/utils';

export function Header() {
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 w-full border-b bg-background/80 backdrop-blur">
      <div className="container flex h-16 items-center justify-between gap-2">
        <Link
          href="/"
          aria-label="Go to home"
          className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md border bg-card font-mono text-xs font-semibold tracking-widest"
        >
          {AVATAR.initials}
        </Link>

        <nav
          className="no-scrollbar flex items-center gap-0.5 overflow-x-auto sm:gap-1"
          aria-label="Main navigation"
        >
          {NAV_ITEMS.map((item) => {
            const active =
              item.path === '/'
                ? pathname === '/'
                : pathname.startsWith(item.path);

            return (
              <Link
                key={item.path}
                href={item.path}
                className={cn(
                  'whitespace-nowrap rounded-md px-2 py-2 text-xs font-medium text-muted-foreground transition-colors hover:text-foreground sm:px-3 sm:text-sm',
                  active && 'text-foreground'
                )}
              >
                {item.title}
              </Link>
            );
          })}
          <div className="shrink-0 pl-1">
            <ModeToggle />
          </div>
        </nav>
      </div>
    </header>
  );
}
