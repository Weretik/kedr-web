import { createContext } from 'react';

/**
 * Where `ReportToolbar` puts its settings inside `ReportSectionCard`: the place under the tabs,
 * `null` until that card is mounted, `undefined` outside a section (the panel stays in the page).
 */
export const ReportPanelSlotContext = createContext<HTMLElement | null | undefined>(undefined);
