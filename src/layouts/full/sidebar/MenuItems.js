import {
  IconAperture, IconCopy, IconLayoutDashboard, IconLogin,
} from '@tabler/icons';

import { uniqueId } from 'lodash';

const Menuitems = [
 
  {
    id: uniqueId(),
    title: 'Dashboard',
    icon: IconLayoutDashboard,
    href: 'admin/dashboard',
  },
  {
    id: uniqueId(),
    title: 'Meeting List',
    icon: IconAperture,
    href: 'admin/meeting_list',
  },
  // {
  //   id: uniqueId(),
  //   title: 'MOM List',
  //   icon: IconAperture,
  //   href: 'admin/mom_list',
  // },
  {
    id: uniqueId(),
    title: 'Meeting Folder',
    icon: IconCopy,
    href: 'admin/meeting_file',
  },
  {
    id: uniqueId(),
    title: 'Staff List',
    icon: IconCopy,
    href: 'admin/staff_list',
  },
  // {
  //   navlabel: true,
  //   subheader: 'Utilities',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Typography',
  //   icon: IconTypography,
  //   href: '/ui/typography',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Shadow',
  //   icon: IconCopy,
  //   href: '/ui/shadow',
  // },
  // {
  //   navlabel: true,
  //   subheader: 'Auth',
  // },
  {
    id: uniqueId(),
    title: 'Login',
    icon: IconLogin,
    href: '/auth/login',
  },
  // {
  //   id: uniqueId(),
  //   title: 'Register',
  //   icon: IconUserPlus,
  //   href: '/auth/register',
  // },
  // {
  //   navlabel: true,
  //   subheader: 'Extra',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Icons',
  //   icon: IconMoodHappy,
  //   href: '/icons',
  // },
  // {
  //   id: uniqueId(),
  //   title: 'Sample Page',
  //   icon: IconAperture,
  //   href: '/sample-page',
  // },
];

export default Menuitems;
