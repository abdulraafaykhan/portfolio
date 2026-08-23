import Link from 'next/link';

import { Button } from '@/components/ui/button';

export default function NotFound() {
  return (
    <div className="container flex min-h-[60vh] flex-col items-center justify-center gap-4 py-16 text-center">
      <h1 className="font-mono text-7xl font-bold tracking-tight">404</h1>
      <p className="text-muted-foreground">
        You found a page that does not exist. Nothing to see here, and
        that is worth celebrating.
      </p>
      <Button asChild variant="outline">
        <Link href="/">Go back home</Link>
      </Button>
    </div>
  );
}
