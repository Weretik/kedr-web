import { Button, ViberIcon } from '@site/shared/ui';
import { SendIcon } from 'lucide-react';

import type { ShellDictionary } from '../../i18n/shell-dictionary';
import type { CompanyContacts } from '@site/core/config';

const buttonClass = 'size-9 sm:size-10 xl:hidden';

/**
 * Telegram and Viber next to the call button below the wide layout, where the messenger row beside the
 * phone number is hidden. An empty link is not shown.
 */
export function HeaderMessengers({
  dictionary,
  links,
}: {
  dictionary: ShellDictionary;
  links: CompanyContacts['links'];
}) {
  return (
    <>
      {links.telegram ? (
        <Button asChild variant="ghost" size="icon" className={buttonClass}>
          <a
            href={links.telegram}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={dictionary.telegram}
          >
            <SendIcon aria-hidden strokeWidth={1.75} />
          </a>
        </Button>
      ) : null}
      {links.viber ? (
        <Button asChild variant="ghost" size="icon" className={buttonClass}>
          <a href={links.viber} aria-label={dictionary.viber}>
            <ViberIcon />
          </a>
        </Button>
      ) : null}
    </>
  );
}
