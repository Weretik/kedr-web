import { getMerchantFeedResponse } from '@site/product/feature';

export function GET(): Promise<Response> {
  return getMerchantFeedResponse();
}
