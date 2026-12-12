import { buildOrderCalculatorBreadcrumbJsonLd } from '@site/cart/seo';
import { CalculatorFrame, CalculatorIntro, getCalculatorCopy } from '@site/cart/ui';
import { COMPANY } from '@site/core/config';
import { JsonLd } from '@site/core/seo';
import { getCompanyContacts } from '@site/shared/company';

import { submitQuickOrder } from '../../actions/submit-quick-order';
import { lookupCalculatorProducts } from '../actions/lookup-calculator-products';
import { searchCalculatorProducts } from '../actions/search-calculator-products';
import { OrderCalculatorController } from '../controllers/order-calculator-controller';

import type { Locale } from '@site/core/i18n';

const actions = {
  search: searchCalculatorProducts,
  lookup: lookupCalculatorProducts,
  submit: submitQuickOrder,
};

/** Static server page: H1, how-to and breadcrumbs in the HTML; the tool is a client island below them. */
export async function OrderCalculatorPage({ locale }: { locale: Locale }) {
  const { phone } = await getCompanyContacts();
  return (
    <CalculatorFrame>
      <JsonLd data={buildOrderCalculatorBreadcrumbJsonLd(locale)} />
      <CalculatorIntro locale={locale} />
      <OrderCalculatorController
        locale={locale}
        company={COMPANY.name}
        phone={phone}
        title={getCalculatorCopy(locale).title}
        actions={actions}
      />
    </CalculatorFrame>
  );
}
