import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import AltRouteOutlinedIcon from '@mui/icons-material/AltRouteOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import CollectionsOutlinedIcon from '@mui/icons-material/CollectionsOutlined';
import ContactPhoneOutlinedIcon from '@mui/icons-material/ContactPhoneOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import GavelOutlinedIcon from '@mui/icons-material/GavelOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import ManageSearchOutlinedIcon from '@mui/icons-material/ManageSearchOutlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import TravelExploreOutlinedIcon from '@mui/icons-material/TravelExploreOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';

import type { NavigationGroup } from '../menu/navigation-item';

/** Blocks of everyday work with deals, the catalog and the site: Продаж, Каталог, Сайт. */
export const businessBlocks: NavigationGroup[] = ([] = [
  {
    icon: <ShoppingBagOutlinedIcon />,
    id: 'sales',
    label: 'Продаж',
    items: [
      { icon: <ShoppingCartOutlinedIcon />, label: 'Замовлення', to: '/orders/new' },
      {
        activeExcept: ['/orders/new'],
        icon: <ReceiptLongOutlinedIcon />,
        label: 'Історія замовлень',
        to: '/orders',
      },
      { icon: <AddShoppingCartOutlinedIcon />, label: 'Замовлення з сайту', to: '/site-orders' },
      { icon: <PeopleOutlinedIcon />, label: 'Клієнти', to: '/customers' },
    ],
  },
  {
    icon: <Inventory2OutlinedIcon />,
    id: 'catalog',
    label: 'Каталог',
    items: [
      { icon: <CategoryOutlinedIcon />, label: 'Товари', to: '/catalog' },
      { icon: <StorefrontOutlinedIcon />, label: 'Моделі', to: '/site-models' },
      { icon: <FactCheckOutlinedIcon />, label: 'Перевірка', to: '/site-review' },
      { icon: <TuneOutlinedIcon />, label: 'Ознаки та фільтри', to: '/site-attributes' },
      { icon: <AccountTreeOutlinedIcon />, label: 'Категорії', to: '/categories' },
      { icon: <PaymentsOutlinedIcon />, label: 'Типи цін', to: '/price-types' },
      { icon: <PhotoLibraryOutlinedIcon />, label: 'Медіа', to: '/media' },
    ],
  },
  {
    icon: <LanguageOutlinedIcon />,
    id: 'site',
    label: 'Сайт',
    items: [
      { icon: <HomeOutlinedIcon />, label: 'Головна сторінка', to: '/home-content' },
      { icon: <HandshakeOutlinedIcon />, label: 'Співпраця', to: '/wholesale-content' },
      { icon: <ArticleOutlinedIcon />, label: 'Статті', to: '/articles' },
      { icon: <ContactPhoneOutlinedIcon />, label: 'Контакти', to: '/company-contacts' },
      { icon: <GavelOutlinedIcon />, label: 'Документи', to: '/documents' },
      { icon: <CollectionsOutlinedIcon />, label: 'Галерея', to: '/gallery' },
      { icon: <TravelExploreOutlinedIcon />, label: 'SEO сторінок', to: '/page-seo' },
      { icon: <InsightsOutlinedIcon />, label: 'Налаштування SEO сайту', to: '/seo-settings' },
      { icon: <ManageSearchOutlinedIcon />, label: 'SEO-огляд', to: '/seo-review' },
      { icon: <AltRouteOutlinedIcon />, label: 'Переадресації', to: '/site-redirects' },
    ],
  },
]);
