/** What goes to the Excel file: every product, or the products of the chosen categories. */
export type ProductExportScope = 'all' | 'categories';

/** One category of the export tree. */
export interface ProductExportNode {
  id: number;
  name: string;
  /** Products of the category and all its subcategories. */
  productCount: number;
  children: readonly ProductExportNode[];
}
