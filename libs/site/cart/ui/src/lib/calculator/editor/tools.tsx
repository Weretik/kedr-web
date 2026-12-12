'use client';
import { Printer, Share2 } from 'lucide-react';
import { useState } from 'react';

import { calculatorCopy } from '../../i18n/calculator-copy';
import s from '../styles/worksheet.module.css';

import type { Locale } from '@site/core/i18n';

export function Tools({ locale, share }: { locale: Locale; share: () => Promise<string> }) {
  const c = calculatorCopy(locale);
  const [url, setUrl] = useState<string>();
  return (
    <div className={s.tools}>
      <button onClick={async () => setUrl(await share())}>
        <Share2 size={16} />
        {c.share}
      </button>
      <button onClick={() => window.print()}>
        <Printer size={16} />
        {c.print}
      </button>
      <span role="status">{url === '' ? c.copied : c.privacy}</span>
      {url && (
        <input
          aria-label={c.share}
          readOnly
          value={url}
          onFocus={(e) => e.currentTarget.select()}
        />
      )}
    </div>
  );
}
