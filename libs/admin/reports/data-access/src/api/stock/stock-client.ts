import { apiClient } from '@admin/shared/api-client';

import type { StockPaths } from '../../contracts/stock-paths.contract';
import type { Client } from 'openapi-fetch';

/**
 * The same typed client (session cookie, CSRF, logging) over the stock operations of KedrStore
 * spec reports/003 until the contract snapshot has them; after `contracts:sync` use `apiClient`.
 */
export const stockClient = apiClient as unknown as Client<StockPaths>;
