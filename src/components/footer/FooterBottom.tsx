import { useTranslations } from "next-intl";

const FooterBottom = () => {
  const t = useTranslations("Footer");

  return (
    <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
      © {new Date().getFullYear()} Gull Yakh. {t("rights")}
    </div>
  );
};

export default FooterBottom;