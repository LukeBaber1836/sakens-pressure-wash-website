"use client";

import { Fragment, useLayoutEffect, useRef, useState, type ReactNode } from "react";

/**
 * Remounts its children every time the page comes back into view. Next keeps pages you've left alive
 * in a hidden React `<Activity>` and restores their state on return, which suits most of the page but
 * not entrance animations: they'd come back mid-way, half played and half skipped. React cleans up
 * layout effects as a page is hidden, so bumping the key there leaves fresh children waiting for the
 * page's return.
 */
export function FreshOnShow({ children }: { children: ReactNode }) {
  const [key, setKey] = useState(0);

  const hidden = useRef(false);

  useLayoutEffect(() => {
    hidden.current = false;
    return () => {
      hidden.current = true;
      // In development, Strict Mode runs this cleanup once on load and shows the page again straight
      // away. Remounting then would replay entrances already under way, so wait to see if it stays hidden.
      queueMicrotask(() => {
        if (hidden.current) setKey((k) => k + 1);
      });
    };
  }, []);

  return <Fragment key={key}>{children}</Fragment>;
}
