'use client';

import { useState } from 'react';

export function usePagination(itemCount: number, perPage: number) {
  const [page, setPage] = useState(1);
  const pageCount = Math.max(1, Math.ceil(itemCount / perPage));

  const safePage = Math.min(page, pageCount);
  const start = (safePage - 1) * perPage;
  const end = start + perPage;

  return {
    page: safePage,
    pageCount,
    slice: [start, end] as const,
    next: () => setPage((current) => Math.min(current + 1, pageCount)),
    previous: () => setPage((current) => Math.max(current - 1, 1)),
  };
}
