import AltRouteOutlinedIcon from '@mui/icons-material/AltRouteOutlined';
import ArticleOutlinedIcon from '@mui/icons-material/ArticleOutlined';
import CollectionsOutlinedIcon from '@mui/icons-material/CollectionsOutlined';
import ContactPhoneOutlinedIcon from '@mui/icons-material/ContactPhoneOutlined';
import GavelOutlinedIcon from '@mui/icons-material/GavelOutlined';
import HandshakeOutlinedIcon from '@mui/icons-material/HandshakeOutlined';
import HomeOutlinedIcon from '@mui/icons-material/HomeOutlined';
import InsightsOutlinedIcon from '@mui/icons-material/InsightsOutlined';
import LanguageOutlinedIcon from '@mui/icons-material/LanguageOutlined';
import ManageSearchOutlinedIcon from '@mui/icons-material/ManageSearchOutlined';
import TravelExploreOutlinedIcon from '@mui/icons-material/TravelExploreOutlined';

import type { NavigationGroup } from '../menu/navigation-item';

/** The public site block: Сайт. */
export const siteBlocks: NavigationGroup[] = [
  {
    icon: <LanguageOutlinedIcon />,
    id: 'site',
    label: 'Сайт',
    items: [
      {
        icon: <HomeOutlinedIcon />,
        label: 'Головна сторінка',
        permission: 'site.home:view',
        to: '/home-content',
      },
      {
        icon: <HandshakeOutlinedIcon />,
        label: 'Співпраця',
        permission: 'site.wholesale:view',
        to: '/wholesale-content',
      },
      {
        icon: <ArticleOutlinedIcon />,
        label: 'Статті',
        permission: 'site.articles:view',
        to: '/articles',
      },
      {
        icon: <ContactPhoneOutlinedIcon />,
        label: 'Контакти',
        permission: 'site.contacts:view',
        to: '/company-contacts',
      },
      {
        icon: <GavelOutlinedIcon />,
        label: 'Документи',
        permission: 'site.documents:view',
        to: '/documents',
      },
      {
        icon: <CollectionsOutlinedIcon />,
        label: 'Галерея',
        permission: 'site.gallery:view',
        to: '/gallery',
      },
      {
        icon: <TravelExploreOutlinedIcon />,
        label: 'SEO сторінок',
        permission: 'site.page-seo:view',
        to: '/page-seo',
      },
      {
        icon: <InsightsOutlinedIcon />,
        label: 'Налаштування SEO сайту',
        permission: 'site.seo-settings:view',
        to: '/seo-settings',
      },
      {
        icon: <ManageSearchOutlinedIcon />,
        label: 'SEO-огляд',
        permission: 'site.seo-review:view',
        to: '/seo-review',
      },
      {
        icon: <AltRouteOutlinedIcon />,
        label: 'Переадресації',
        permission: 'site.redirects:view',
        to: '/site-redirects',
      },
    ],
  },
];
