"use client";

import { Phone, MapPin, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

const ContactInfo = () => {
  const t = useTranslations("ContactInfo");

  return (
    <div className="w-full space-y-6 bg-secondary-500 dark:bg-gray-800 dark:border dark:border-gray-700 p-3 md:p-6 rounded-xl md:rounded-2xl text-white flex flex-col justify-center">

      {/* Phone */}
      <div className="flex items-center gap-3">
        <Phone className="text-primary-500" />
        <div>
          <p className="text-sm md:text-base font-semibold dark:text-gray-300">
            +93 700 123 456
          </p>
          <p className="text-sm text-gray-100 dark:text-gray-400">
            {t("call")}
          </p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center gap-3">
        <MapPin className="text-primary-500" />
        <div>
          <p className="text-sm md:text-base font-semibold dark:text-gray-300">
            Kabul, Afghanistan
          </p>
          <p className="text-sm text-gray-100 dark:text-gray-400">
            {t("location")}
          </p>
        </div>
      </div>

      {/* Hours */}
      <div className="flex items-center gap-3">
        <Clock className="text-primary-500" />
        <div>
          <p className="text-sm md:text-base font-semibold dark:text-gray-300">
            9AM - 11PM
          </p>
          <p className="text-sm text-gray-100 dark:text-gray-400">
            {t("hours")}
          </p>
        </div>
      </div>

    </div>
  );
};

export default ContactInfo;