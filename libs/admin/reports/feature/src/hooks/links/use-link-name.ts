import {
  useGetLinkCandidatesQuery,
  useLinkNameMutation,
  useMarkNameNotInAdminMutation,
} from '@admin/reports/data-access';
import { useState } from 'react';

import { reportErrorMessage } from '../../errors/report-error-message';
import { initialLinkSearch } from '../../model/link-search';
import { useDelayedValue } from '../page-state/use-delayed-value';

import type { NameLinkKind, NameLinkRow } from '@admin/reports/model';

/** The side panel that links one report name; the search starts from the name itself. */
export function useLinkName(kind: NameLinkKind) {
  const [row, setRow] = useState<NameLinkRow | null>(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [link, linking] = useLinkNameMutation();
  const [mark, marking] = useMarkNameNotInAdminMutation();
  const busy = linking.isLoading || marking.isLoading;
  const delayedSearch = useDelayedValue(search);
  const candidates = useGetLinkCandidatesQuery({ kind, search: delayedSearch }, { skip: !row });

  const open = (next: NameLinkRow) => {
    setRow(next);
    setSearch(initialLinkSearch(next.name));
    setSelected(next.targetCode ?? '');
    setError(null);
  };

  const save = async () => {
    if (!row || !selected || busy) return;
    setError(null);
    try {
      await link({ kind, name: row.name, targetCode: selected }).unwrap();
      setNotice(`«${row.name}» звʼязано.`);
      setRow(null);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Назву або ціль не знайдено. Оновіть сторінку.'));
    }
  };

  const markNotInAdmin = async () => {
    if (!row || busy) return;
    setError(null);
    try {
      await mark({ name: row.name }).unwrap();
      setNotice(`«${row.name}» позначено: немає на сайті, 1С не передає.`);
      setRow(null);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Покупця не знайдено у звітах. Оновіть сторінку.'));
    }
  };

  return {
    row,
    open,
    close: () => setRow(null),
    search,
    setSearch,
    candidates: candidates.data ?? [],
    loading: candidates.isFetching,
    selected,
    setSelected,
    save,
    markNotInAdmin,
    saving: busy,
    error,
    notice,
    clearNotice: () => setNotice(null),
  };
}
