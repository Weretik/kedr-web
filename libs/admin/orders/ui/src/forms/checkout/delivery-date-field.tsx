import { AdapterDayjs } from '@mui/x-date-pickers/AdapterDayjs';
import { DatePicker } from '@mui/x-date-pickers/DatePicker';
import { ukUA } from '@mui/x-date-pickers/locales';
import { LocalizationProvider } from '@mui/x-date-pickers/LocalizationProvider';
import dayjs from 'dayjs';
import 'dayjs/locale/uk';
import { useState } from 'react';

const ukText = {
  ...ukUA.components.MuiLocalizationProvider.defaultProps.localeText,
  fieldDayPlaceholder: () => 'ДД',
  fieldMonthPlaceholder: () => 'ММ',
  fieldYearPlaceholder: () => 'РРРР',
};

interface Props {
  disabled: boolean;
  /** `invalid` while the typed date is incomplete, impossible or in the past. */
  onChange: (date: string, invalid: boolean) => void;
}

/** «Дата доставки» for 1C: a calendar day from today on, optional; reports `YYYY-MM-DD` or ''. */
export function DeliveryDateField({ disabled, onChange }: Props) {
  // The picker keeps its own value, so a half-typed date is not wiped by the page.
  const [value, setValue] = useState<dayjs.Dayjs | null>(null);
  const [invalid, setInvalid] = useState(false);
  return (
    <LocalizationProvider adapterLocale="uk" dateAdapter={AdapterDayjs} localeText={ukText}>
      <DatePicker
        disabled={disabled}
        disablePast
        label="Дата доставки"
        onChange={(next, { validationError }) => {
          const wrong = validationError !== null;
          setValue(next);
          setInvalid(wrong);
          onChange(next && !wrong ? next.format('YYYY-MM-DD') : '', wrong);
        }}
        slotProps={{
          field: { clearable: true },
          textField: {
            fullWidth: true,
            helperText: invalid ? 'Вкажіть сьогоднішню або пізнішу дату.' : undefined,
          },
        }}
        value={value}
      />
    </LocalizationProvider>
  );
}
