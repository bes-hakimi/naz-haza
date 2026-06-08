import {
  FiHome,
  FiClipboard,
  FiShoppingBag,
  FiUsers,
  FiTag,
  FiBarChart2,
  FiMessageSquare,
} from 'react-icons/fi';

export const mainItems = [
  {
    title: 'داشبورد',
    path: '/admin/dashboard',
    icon: FiHome,
  },
  {
    title: 'سفارشات',
    path: '/admin/orders/list',
    icon: FiClipboard,
  },
  {
    title: 'محصولات',
    path: '/admin/product/list',
    icon: FiShoppingBag,
  },
  {
    title: 'کاربران',
    path: '/admin/users/list',
    icon: FiUsers,
  },
];

export const moreItems = [
  {
    title: 'دسته‌بندی‌ها',
    path: '/admin/categories/list',
    icon: FiTag,
  },
  {
    title: 'گزارشات',
    path: '/admin/report',
    icon: FiBarChart2,
  },
  {
    title: 'پیام‌ها',
    path: '/admin/messages/list',
    icon: FiMessageSquare,
  },
];