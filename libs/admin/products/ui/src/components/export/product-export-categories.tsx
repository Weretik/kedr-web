import { SearchField } from '@admin/shared/ui';
import { Button, Stack, Typography } from '@mui/material';

import { ProductExportTree } from './product-export-tree';

import type { ProductExportNode } from '@admin/products/model';

interface ProductExportCategoriesProps {
  nodes: readonly ProductExportNode[];
  allNodes: ReadonlyMap<number, ProductExportNode>;
  selected: ReadonlySet<number>;
  /** «Вибрано: …»; null while nothing is chosen. */
  chosenText: string | null;
  search: string;
  expandedIds: readonly number[];
  disabled: boolean;
  onSearchChange: (search: string) => void;
  onToggle: (id: number) => void;
  onExpandedChange: (ids: number[]) => void;
  onClear: () => void;
}

/** Search, what is chosen so far, and the category tree of the export panel. */
export function ProductExportCategories({
  chosenText,
  disabled,
  nodes,
  onClear,
  onSearchChange,
  search,
  ...tree
}: ProductExportCategoriesProps) {
  return (
    <>
      <SearchField
        fullWidth
        onChange={onSearchChange}
        placeholder="Пошук категорії"
        size="small"
        slotProps={{ htmlInput: { 'aria-label': 'Пошук категорії' } }}
        value={search}
      />
      <Stack
        direction="row"
        spacing={2}
        sx={{ alignItems: 'center', justifyContent: 'space-between', minHeight: 32 }}
      >
        <Typography color="text.secondary" sx={{ overflowWrap: 'anywhere' }} variant="body2">
          {chosenText ?? 'Позначте одну або кілька категорій'}
        </Typography>
        {chosenText ? (
          <Button disabled={disabled} onClick={onClear} size="small" sx={{ flexShrink: 0 }}>
            Зняти вибір
          </Button>
        ) : null}
      </Stack>
      {nodes.length > 0 ? (
        <ProductExportTree {...tree} disabled={disabled} nodes={nodes} />
      ) : (
        <Typography color="text.secondary" variant="body2">
          Категорій не знайдено
        </Typography>
      )}
    </>
  );
}
