import { Phone, MapPin } from "lucide-react";
import { useTranslations } from "next-intl";

const FooterContact = () => {
  const t = useTranslations("Footer");

  return (
    <div>
      <h3 className="mb-4 font-semibold text-white">
        {t("contact")}
      </h3>

      <div className="space-y-3 text-sm">
        <div className="flex items-center gap-2">
          <Phone size={16} />
          <span>+93 700 123 456</span>
        </div>

        <div className="flex items-center gap-2">
          <MapPin size={16} />
          <span>Kabul, Afghanistan</span>
        </div>
      </div>
    </div>
  );
};

export default FooterContact;