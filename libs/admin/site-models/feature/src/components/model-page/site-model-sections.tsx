import { useGetSiteModelDocumentsQuery } from '@admin/site-models/data-access';
import { SiteModelCharacteristicsCard, SiteModelSeoSummaryCard } from '@admin/site-models/ui';
import { Box, Stack, Tab, Tabs } from '@mui/material';
import { useState } from 'react';

import { SiteModelProductsBlock } from './site-model-products-block';
import { SiteModelDocumentsSection } from '../model-documents/site-model-documents-section';

import type { useSiteModelEditor } from '../../hooks/model-editor/use-site-model-editor';
import type { EditedSiteProduct } from '../product-pane/product-attributes-panel';
import type { SiteModel } from '@admin/site-models/model';

type SiteModelSection = 'products' | 'characteristics' | 'documents' | 'seo';

interface SiteModelSectionsProps {
  model: SiteModel;
  editor: ReturnType<typeof useSiteModelEditor>;
  onAdd: () => void;
  onEditDocuments: () => void;
  onEditAttributes: (product: EditedSiteProduct) => void;
}

/** «Товари», «Характеристики», «Документи» and «SEO та опис» of the model page: one tab at a time (owner, 2026-11-26). */
export function SiteModelSections({
  editor,
  model,
  onAdd,
  onEditAttributes,
  onEditDocuments,
}: SiteModelSectionsProps) {
  const [section, setSection] = useState<SiteModelSection>('products');
  const documents = useGetSiteModelDocumentsQuery(model.id).data;
  return (
    <Stack spacing={3}>
      <Box sx={{ borderBottom: 1, borderColor: 'divider' }}>
        <Tabs
          aria-label="Розділи моделі"
          onChange={(_event, value: SiteModelSection) => setSection(value)}
          value={section}
          variant="scrollable"
        >
          <Tab label={`Товари (${model.products.length})`} value="products" />
          <Tab label="Характеристики" value="characteristics" />
          <Tab
            label={documents ? `Документи (${documents.items.length})` : 'Документи'}
            value="documents"
          />
          <Tab label="SEO та опис" value="seo" />
        </Tabs>
      </Box>
      {section === 'products' ? (
        <SiteModelProductsBlock
          editor={editor}
          model={model}
          onAdd={onAdd}
          onEditAttributes={onEditAttributes}
        />
      ) : null}
      {section === 'characteristics' ? (
        <SiteModelCharacteristicsCard characteristics={model.characteristics} />
      ) : null}
      {section === 'documents' ? (
        <SiteModelDocumentsSection
          modelId={model.id}
          onEdit={onEditDocuments}
          proposed={model.status === 'proposed'}
        />
      ) : null}
      {section === 'seo' ? <SiteModelSeoSummaryCard model={model} /> : null}
    </Stack>
  );
}
