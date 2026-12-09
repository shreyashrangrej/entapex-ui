"use client";

import {
  Pagination,
  PaginationEllipsis,
  PaginationItem,
  PaginationLink,
  PaginationList,
  PaginationNext,
  PaginationPrevious,
} from "@/components/kit/pagination";

export function PaginationDemo() {
  return (
    <Pagination aria-label="Invoices" pageCount={12} defaultPage={4}>
      <PaginationList>
        {({ items, page, pageCount }) => (
          <>
            <PaginationItem>
              <PaginationPrevious />
            </PaginationItem>
            {/* Phones show only the current page, with its count. */}
            {items.map((item) => (
              <PaginationItem key={item} className={item === page ? undefined : "max-sm:hidden"}>
                {typeof item === "number" ? <PaginationLink page={item} /> : <PaginationEllipsis />}
              </PaginationItem>
            ))}
            <PaginationItem
              aria-hidden="true"
              className="px-1 text-muted-foreground text-sm tabular-nums sm:hidden"
            >
              of {pageCount}
            </PaginationItem>
            <PaginationItem>
              <PaginationNext />
            </PaginationItem>
          </>
        )}
      </PaginationList>
    </Pagination>
  );
}
