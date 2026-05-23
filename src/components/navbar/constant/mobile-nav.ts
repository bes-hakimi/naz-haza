

import {
  House,
  UtensilsCrossed,
  Heart,
  ShoppingBag,
  UserRound,
  Phone,
  Info,
} from "lucide-react";

export const mobileNavItems = (
  locale: string,
  profileHref: string,
  wishlistCount: number,
  cartCount: number
) => [
  {
    key: "home",
    href: `/${locale}`,
    icon: House,
    badge: 0,
  },
  {
    key: "menu",
    href: `/${locale}/menu`,
    icon: UtensilsCrossed,
    badge: 0,
  },
  {
    key: "wishlist",
    href: `/${locale}/wishlist`,
    icon: Heart,
    badge: wishlistCount,
  },
  {
    key: "cart",
    href: `/${locale}/cart`,
    icon: ShoppingBag,
    badge: cartCount,
  },
  {
    key: "about",
    href: `/${locale}/about`,
    icon: Info,
    badge: 0,
  },
  {
    key: "contact",
    href: `/${locale}/contact`,
    icon: Phone,
    badge: 0,
  },
  {
    key: "profile",
    href: profileHref,
    icon: UserRound,
    badge: 0,
  },
];