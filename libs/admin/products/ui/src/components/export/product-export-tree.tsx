import { hasChosenInside } from '@admin/products/model';
import { Stack, Typography } from '@mui/material';
import { SimpleTreeView } from '@mui/x-tree-view/SimpleTreeView';
import { TreeItem } from '@mui/x-tree-view/TreeItem';

import type { ProductExportNode } from '@admin/products/model';

interface ProductExportTreeProps {
  /** The visible part of the tree; a search hides the rest. */
  nodes: readonly ProductExportNode[];
  /** The same categories without the search, so a hidden choice still marks its parent. */
  allNodes: ReadonlyMap<number, ProductExportNode>;
  selected: ReadonlySet<number>;
  expandedIds: readonly number[];
  disabled: boolean;
  onToggle: (id: number) => void;
  onExpandedChange: (ids: number[]) => void;
}

const noPropagation = { descendants: false, parents: false };

/** Collapsible category tree with a checkbox and the number of products in every row. */
export function ProductExportTree({
  allNodes,
  disabled,
  expandedIds,
  nodes,
  onExpandedChange,
  onToggle,
  selected,
}: ProductExportTreeProps) {
  const renderNodes = (items: readonly ProductExportNode[]) =>
    items.map((node) => {
      const checked = selected.has(node.id);
      const final = node.children.length === 0;
      const checkbox = {
        checked,
        indeterminate: !checked && hasChosenInside(allNodes.get(node.id) ?? node, selected),
      };
      return (
        <TreeItem
          disabled={disabled}
          itemId={String(node.id)}
          key={node.id}
          label={
            <Stack
              direction="row"
              // A click on a category with subcategories opens it; on a final one it ticks it.
              onClick={final && !disabled ? () => onToggle(node.id) : undefined}
              spacing={1}
              sx={{ alignItems: 'center' }}
            >
              <Typography
                component="span"
                sx={{ flex: 1, fontWeight: final ? 400 : 600, overflowWrap: 'anywhere' }}
                variant="body2"
              >
                {node.name}
              </Typography>
              <Typography
                color="text.secondary"
                component="span"
                sx={{ fontVariantNumeric: 'tabular-nums' }}
                variant="caption"
              >
                {node.productCount.toLocaleString('uk-UA')}
              </Typography>
            </Stack>
          }
          slotProps={{ checkbox }}
        >
          {final ? null : renderNodes(node.children)}
        </TreeItem>
      );
    });

  return (
    <SimpleTreeView
      aria-label="Категорії для експорту"
      checkboxSelection
      expandedItems={expandedIds.map(String)}
      multiSelect
      onExpandedItemsChange={(_event, ids) => onExpandedChange(ids.map(Number))}
      onItemSelectionToggle={(_event, id) => onToggle(Number(id))}
      selectedItems={[...selected].map(String)}
      selectionPropagation={noPropagation}
      sx={{
        // The checkbox already shows the choice; a green row per tick would be too loud.
        '& .MuiTreeItem-content[data-selected]': {
          bgcolor: 'transparent',
          color: 'text.primary',
        },
      }}
    >
      {renderNodes(nodes)}
    </SimpleTreeView>
  );
}
