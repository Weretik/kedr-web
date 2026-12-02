export type ContactDialogCopy = {
  title: string;
  hint: string;
  copy: string;
  copied: string;
  copyFailed: string;
  close: string;
  telegram: string;
  viber: string;
};

export const CONTACT_DIALOG_COPY: Record<'uk' | 'ru', ContactDialogCopy> = {
  uk: {
    title: 'Зв’яжіться з нами',
    hint: 'Зателефонуйте за номером або напишіть у месенджер.',
    copy: 'Скопіювати',
    copied: 'Номер скопійовано',
    copyFailed: 'Не вдалося скопіювати, номер:',
    close: 'Закрити',
    telegram: 'Telegram',
    viber: 'Viber',
  },
  ru: {
    title: 'Свяжитесь с нами',
    hint: 'Позвоните по номеру или напишите в мессенджер.',
    copy: 'Скопировать',
    copied: 'Номер скопирован',
    copyFailed: 'Не удалось скопировать, номер:',
    close: 'Закрыть',
    telegram: 'Telegram',
    viber: 'Viber',
  },
};
