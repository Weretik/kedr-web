'use client';

import { Button, DialogDescription, DialogTitle, ViberIcon } from '@site/shared/ui';
import { CheckIcon, CopyIcon, SendIcon } from 'lucide-react';
import { useState } from 'react';

import type { ContactDialogCopy } from './contact-dialog-copy';

type ContactDialogBodyProps = {
  copy: ContactDialogCopy;
  phone: { display: string; e164: string };
  links: { telegram: string; viber: string };
  hours: readonly string[];
};

/** The window content: number, copy button, messengers, and hours. It is mounted only while the window is open. */
export function ContactDialogBody({ copy, phone, links, hours }: ContactDialogBodyProps) {
  const [state, setState] = useState<'idle' | 'copied' | 'failed'>('idle');

  const copyNumber = async () => {
    try {
      if (!navigator.clipboard?.writeText) throw new Error('Clipboard unavailable');
      await navigator.clipboard.writeText(phone.e164);
      setState('copied');
    } catch {
      setState('failed');
    }
  };

  const messengers = [
    { href: links.telegram, label: copy.telegram, Icon: SendIcon },
    { href: links.viber, label: copy.viber, Icon: ViberIcon },
  ].filter((item) => item.href);

  return (
    <>
      <DialogTitle>{copy.title}</DialogTitle>
      <DialogDescription>{copy.hint}</DialogDescription>
      <p className="text-3xl font-bold tracking-tight select-text">{phone.display}</p>
      <div className="flex flex-wrap items-center gap-2">
        <Button
          type="button"
          variant="brand"
          onClick={copyNumber}
          data-analytics-event="copy_phone"
        >
          {state === 'copied' ? (
            <CheckIcon aria-hidden strokeWidth={1.75} />
          ) : (
            <CopyIcon aria-hidden strokeWidth={1.75} />
          )}
          {copy.copy}
        </Button>
        {messengers.map(({ href, label, Icon }) => (
          <Button key={label} asChild variant="outline">
            <a href={href} target="_blank" rel="noopener noreferrer">
              <Icon aria-hidden strokeWidth={1.75} />
              {label}
            </a>
          </Button>
        ))}
      </div>
      <p role="status" aria-live="polite" className="min-h-5 text-sm text-muted-foreground">
        {state === 'copied' ? copy.copied : null}
        {state === 'failed' ? (
          <>
            {copy.copyFailed} <span className="whitespace-nowrap select-text">{phone.e164}</span>
          </>
        ) : null}
      </p>
      {hours.length ? (
        <ul className="grid gap-1 border-t border-border pt-3 text-sm text-muted-foreground">
          {hours.map((line) => (
            <li key={line}>{line}</li>
          ))}
        </ul>
      ) : null}
    </>
  );
}
