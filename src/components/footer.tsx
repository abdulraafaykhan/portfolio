import Link from 'next/link';

import { AVATAR } from '@/data';
import { NAV_ITEMS, SITE } from '@/constants';

export function Footer() {
  return (
    <footer className="border-t">
      <div className="container flex flex-col items-center justify-between gap-4 py-8 sm:flex-row">
        <p className="text-sm text-muted-foreground">
          &copy; {new Date().getFullYear()} &bull;{' '}
          <a
            href={`mailto:${SITE.email}`}
            className="font-medium underline-offset-4 hover:underline"
          >
            {AVATAR.name}
          </a>{' '}
          &mdash; All rights reserved.
        </p>
        <nav className="flex flex-wrap items-center justify-center gap-x-3 gap-y-1 text-sm text-muted-foreground">
          {NAV_ITEMS.map((item, index) => (
            <span key={item.path} className="flex items-center gap-3">
              {index > 0 && <span aria-hidden="true">|</span>}
              <Link
                href={item.path}
                className="underline-offset-4 hover:text-foreground hover:underline"
              >
                {item.title}
              </Link>
            </span>
          ))}
        </nav>
      </div>
    </footer>
  );
}
