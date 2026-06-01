
import {
  FiHome,
  FiShoppingBag,
  FiUsers,
  FiClipboard,
  FiSettings,
  FiBarChart2,
  FiTag,
  FiMessageSquare,
} from 'react-icons/fi';

export interface MenuItem {
  title: string;
  path: string;
  icon: React.ElementType;
}

export const menuItems: MenuItem[] = [
  { title: 'داشبورد', path: '/admin', icon: FiHome },
  { title: 'سفارشات', path: '/admin/orders', icon: FiClipboard },
  { title: 'محصولات', path: '/admin/product/list', icon: FiShoppingBag },
  { title: 'دسته‌بندی‌ها', path: '/admin/categories/list', icon: FiTag },
  { title: 'کاربران', path: '/admin/users', icon: FiUsers },
  { title: 'گزارشات', path: '/admin/reports', icon: FiBarChart2 },
  { title: 'پیام‌ها', path: '/admin/messages', icon: FiMessageSquare },
  { title: 'تنظیمات', path: '/admin/settings', icon: FiSettings },
];