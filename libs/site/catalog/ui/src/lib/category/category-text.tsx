'use client';

import { cn, RichText } from '@site/shared/ui';
import { ChevronDownIcon } from 'lucide-react';
import { useId, useState } from 'react';

type CategoryTextProps = {
  html: string;
  /** Long text starts folded to a few lines; the whole text is still in the HTML. */
  collapsible: boolean;
  moreLabel: string;
  lessLabel: string;
};

/** Admin-written category text (sanitized by the backend); a long one folds with a fade and a toggle. */
export function CategoryText({ collapsible, html, lessLabel, moreLabel }: CategoryTextProps) {
  const [open, setOpen] = useState(false);
  const id = useId();
  const folded = collapsible && !open;

  return (
    <div className="min-w-0">
      <RichText
        className={
          folded
            ? 'max-h-56 overflow-hidden [mask-image:linear-gradient(to_bottom,black_60%,transparent)]'
            : undefined
        }
        html={html}
        id={id}
      />
      {collapsible && (
        <button
          type="button"
          aria-controls={id}
          aria-expanded={open}
          onClick={() => setOpen((value) => !value)}
          className="mt-3 inline-flex min-h-11 items-center gap-1.5 rounded-md text-sm font-semibold text-primary focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-ring"
        >
          {open ? lessLabel : moreLabel}
          <ChevronDownIcon
            aria-hidden
            size={16}
            className={cn(
              'transition-transform motion-reduce:transition-none',
              open && 'rotate-180',
            )}
          />
        </button>
      )}
    </div>
  );
}
