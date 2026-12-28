import AccountTreeOutlinedIcon from '@mui/icons-material/AccountTreeOutlined';
import AddShoppingCartOutlinedIcon from '@mui/icons-material/AddShoppingCartOutlined';
import CategoryOutlinedIcon from '@mui/icons-material/CategoryOutlined';
import FactCheckOutlinedIcon from '@mui/icons-material/FactCheckOutlined';
import Inventory2OutlinedIcon from '@mui/icons-material/Inventory2Outlined';
import PaymentsOutlinedIcon from '@mui/icons-material/PaymentsOutlined';
import PeopleOutlinedIcon from '@mui/icons-material/PeopleOutlined';
import PhotoLibraryOutlinedIcon from '@mui/icons-material/PhotoLibraryOutlined';
import ReceiptLongOutlinedIcon from '@mui/icons-material/ReceiptLongOutlined';
import ShoppingBagOutlinedIcon from '@mui/icons-material/ShoppingBagOutlined';
import ShoppingCartOutlinedIcon from '@mui/icons-material/ShoppingCartOutlined';
import StorefrontOutlinedIcon from '@mui/icons-material/StorefrontOutlined';
import TuneOutlinedIcon from '@mui/icons-material/TuneOutlined';
import WarehouseOutlinedIcon from '@mui/icons-material/WarehouseOutlined';

import type { NavigationGroup } from '../menu/navigation-item';

/** Blocks of everyday work with deals and the catalog: Продаж, Каталог. */
export const businessBlocks: NavigationGroup[] = [
  {
    icon: <ShoppingBagOutlinedIcon />,
    id: 'sales',
    label: 'Продаж',
    items: [
      {
        icon: <ShoppingCartOutlinedIcon />,
        label: 'Замовлення',
        permission: 'sales.orders:view',
        to: '/orders/new',
      },
      {
        activeExcept: ['/orders/new'],
        icon: <ReceiptLongOutlinedIcon />,
        label: 'Історія замовлень',
        permission: 'sales.history:view',
        to: '/orders',
      },
      {
        icon: <AddShoppingCartOutlinedIcon />,
        label: 'Замовлення з сайту',
        permission: 'sales.site-orders:view',
        to: '/site-orders',
      },
      {
        icon: <PeopleOutlinedIcon />,
        label: 'Клієнти',
        permission: 'sales.customers:view',
        to: '/customers',
      },
    ],
  },
  {
    icon: <Inventory2OutlinedIcon />,
    id: 'catalog',
    label: 'Каталог',
    items: [
      {
        icon: <CategoryOutlinedIcon />,
        label: 'Товари',
        permission: 'catalog.products:view',
        to: '/catalog',
      },
      {
        icon: <StorefrontOutlinedIcon />,
        label: 'Моделі',
        permission: 'catalog.showcase:view',
        to: '/site-models',
      },
      {
        icon: <FactCheckOutlinedIcon />,
        label: 'Перевірка',
        permission: 'catalog.showcase:view',
        to: '/site-review',
      },
      {
        icon: <TuneOutlinedIcon />,
        label: 'Ознаки та фільтри',
        permission: 'catalog.showcase:view',
        to: '/site-attributes',
      },
      {
        icon: <AccountTreeOutlinedIcon />,
        label: 'Категорії',
        permission: 'catalog.categories:view',
        to: '/categories',
      },
      {
        icon: <PaymentsOutlinedIcon />,
        label: 'Типи цін',
        permission: 'catalog.price-types:view',
        to: '/price-types',
      },
      {
        icon: <WarehouseOutlinedIcon />,
        label: 'Склади',
        permission: 'catalog.warehouses:view',
        to: '/warehouses',
      },
      {
        icon: <PhotoLibraryOutlinedIcon />,
        label: 'Медіа',
        permission: 'catalog.media:view',
        to: '/media',
      },
    ],
  },
];
