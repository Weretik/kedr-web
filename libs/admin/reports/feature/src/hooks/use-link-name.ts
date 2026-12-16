import { useGetLinkCandidatesQuery, useLinkNameMutation } from '@admin/reports/data-access';
import { useState } from 'react';

import { useDelayedValue } from './use-delayed-value';
import { reportErrorMessage } from '../errors/report-error-message';
import { initialLinkSearch } from '../model/link-search';

import type { NameLinkKind, NameLinkRow } from '@admin/reports/model';

/** The side panel that links one report name; the search starts from the name itself. */
export function useLinkName(kind: NameLinkKind) {
  const [row, setRow] = useState<NameLinkRow | null>(null);
  const [search, setSearch] = useState('');
  const [selected, setSelected] = useState('');
  const [error, setError] = useState<string | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const [link, linking] = useLinkNameMutation();
  const delayedSearch = useDelayedValue(search);
  const candidates = useGetLinkCandidatesQuery({ kind, search: delayedSearch }, { skip: !row });

  const open = (next: NameLinkRow) => {
    setRow(next);
    setSearch(initialLinkSearch(next.name));
    setSelected(next.targetCode ?? '');
    setError(null);
  };

  const save = async () => {
    if (!row || !selected || linking.isLoading) return;
    setError(null);
    try {
      await link({ kind, name: row.name, targetCode: selected }).unwrap();
      setNotice(`«${row.name}» звʼязано.`);
      setRow(null);
    } catch (cause) {
      setError(reportErrorMessage(cause, 'Назву або ціль не знайдено. Оновіть сторінку.'));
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
    saving: linking.isLoading,
    error,
    notice,
    clearNotice: () => setNotice(null),
  };
}
