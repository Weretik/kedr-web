/** An employee as 1C sends it; not an admin user. */
export interface OneCEmployee {
  id: string;
  name: string;
  email: string | null;
  phone: string | null;
}

export interface OneCEmployeeList {
  /** When 1C last refreshed the list; null when it never did. */
  syncedAt: string | null;
  items: OneCEmployee[];
}

/** An employee who has an email, so an admin user can be made from them. */
export type OneCEmployeeWithEmail = OneCEmployee & { email: string };
