/** A product similar buyers take and this buyer does not (backend R-21). */
export interface BuyerSuggestion {
  key: string;
  name: string;
  code: string | null;
  /** How many similar buyers take it, of `similarTotal`. */
  takenBy: number;
  similarTotal: number;
  /** Dollars a month a similar buyer usually spends on it. */
  usualPerMonth: number;
}

/** A product the buyer took for months and then stopped. */
export interface StoppedProduct {
  key: string;
  name: string;
  code: string | null;
  lastMonth: string;
  monthsBought: number;
  perMonth: number;
}

/** «Що запропонувати» for one buyer over the 12 newest stored months. */
export interface BuyerSuggestions {
  key: string;
  name: string;
  code: string | null;
  months: string[];
  perMonth: number;
  products: number;
  similar: number;
  potentialPerMonth: number;
  suggestions: BuyerSuggestion[];
  suggestionsTotal: number;
  stopped: StoppedProduct[];
}
