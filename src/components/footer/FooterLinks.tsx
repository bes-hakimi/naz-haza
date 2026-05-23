import { useTranslations } from "next-intl";
import Link from "next/link";

const FooterLinks = () => {
  const t = useTranslations("Footer");

  const links = [
    {
      label: "Home",
      href: "/",
    },
    {
      label: "Menu",
      href: "/menu",
    },
    {
      label: "About",
      href: "/about",
    },
    {
      label: "Contact",
      href: "/contact",
    },
  ];

  return (
    <div>
      <h3 className="mb-4 font-semibold text-white">
        {t("quickLinks")}
      </h3>

      <ul className="space-y-2 text-sm">
        {links.map((link) => (
          <li key={link.href}>
            <Link
              href={link.href}
              className="transition hover:text-primary-500"
            >
              {link.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default FooterLinks;