import { CircleXIcon, TriangleAlertIcon } from 'lucide-react';

import { getCalculatorCopy } from '../../i18n/calculator-copy';
import { cartMessage } from '../../i18n/cart-messages';

import type { CalculatorOrderProps } from '../view/calculator-ui-props';

/** The answer to a failed send: check the contacts, a changed order, or an unknown outcome with the phone. */
export function CalculatorSendResult({
  locale,
  result,
  phone,
  pending,
  onSubmit,
}: Pick<CalculatorOrderProps, 'locale' | 'result' | 'phone' | 'pending' | 'onSubmit'>) {
  const copy = getCalculatorCopy(locale);
  if (!result || result.kind === 'created') return null;
  const messages = result.messages
    .filter((message) => message.trim())
    .map((message) => cartMessage(locale, message));
  const uncertain = result.kind === 'uncertain';
  const title =
    result.kind === 'validation'
      ? copy.invalidTitle
      : uncertain
        ? copy.uncertainTitle
        : copy.conflictTitle;
  const Icon = uncertain ? CircleXIcon : TriangleAlertIcon;
  return (
    <div
      role="alert"
      className={`flex min-w-0 items-start gap-2 rounded-md p-3 text-sm leading-relaxed ${uncertain ? 'bg-(--oc-bad-bg) text-(--oc-bad)' : 'bg-(--oc-warn-bg) text-(--oc-warn)'}`}
    >
      <Icon aria-hidden className="mt-0.5 size-4 shrink-0" strokeWidth={1.75} />
      <div className="min-w-0 [overflow-wrap:anywhere]">
        <p className="font-semibold">{title}</p>
        {uncertain && <p className="mt-1 text-(--oc-ink)">{copy.uncertainText}</p>}
        {messages.length > 0 && (
          <ul className="mt-1 grid gap-1 text-(--oc-ink)">
            {messages.map((message, index) => (
              <li key={`${message}-${index}`}>{message}</li>
            ))}
          </ul>
        )}
        {result.kind !== 'validation' && (
          <div className="mt-2 flex flex-wrap items-center gap-x-4">
            <a
              href={`tel:${phone.e164}`}
              className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
            >
              {phone.display}
            </a>
            {uncertain && (
              <button
                type="button"
                disabled={pending}
                className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
                onClick={onSubmit}
              >
                {copy.tryAgain}
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
