'use client';

import { Dialog, DialogContent } from '@site/shared/ui';
import { useState } from 'react';

import { ContactDialogBody } from './contact-dialog-body';
import { CONTACT_DIALOG_COPY } from './contact-dialog-copy';

import type { MouseEvent, ReactNode } from 'react';

type ContactDialogLinkProps = {
  locale: 'uk' | 'ru';
  phone: { display: string; e164: string };
  /** Messenger links; an empty one is not shown. */
  links: { telegram: string; viber: string };
  /** Opening hours lines, e.g. `Пн–Пт 9:00–16:00`. */
  hours: readonly string[];
  className?: string;
  children: ReactNode;
};

/** True on phones and tablets, where a `tel:` link starts a call right away. */
function isTouchDevice(): boolean {
  return typeof window.matchMedia === 'function' && window.matchMedia('(pointer: coarse)').matches;
}

/**
 * A call link that works everywhere: on a phone it dials, on a computer (where the browser would ask which
 * program handles `tel:`) it opens a small window with the number, a copy button, messengers, and hours.
 * Without JavaScript it stays a plain `tel:` link.
 */
export function ContactDialogLink({
  locale,
  phone,
  links,
  hours,
  className,
  children,
}: ContactDialogLinkProps) {
  const copy = CONTACT_DIALOG_COPY[locale];
  const [open, setOpen] = useState(false);
  const [trigger, setTrigger] = useState<HTMLAnchorElement | null>(null);

  const onClick = (event: MouseEvent<HTMLAnchorElement>) => {
    if (isTouchDevice()) return;
    event.preventDefault();
    setOpen(true);
  };

  return (
    <>
      <a ref={setTrigger} href={'tel:' + phone.e164} onClick={onClick} className={className}>
        {children}
      </a>
      <Dialog open={open} onOpenChange={setOpen}>
        <DialogContent
          closeLabel={copy.close}
          className="max-w-sm"
          onCloseAutoFocus={(event) => {
            event.preventDefault();
            trigger?.focus();
          }}
        >
          <ContactDialogBody copy={copy} phone={phone} links={links} hours={hours} />
        </DialogContent>
      </Dialog>
    </>
  );
}
