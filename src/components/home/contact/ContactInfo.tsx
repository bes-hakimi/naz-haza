"use client";

import { Phone, MapPin, Clock } from "lucide-react";
import { useTranslations } from "next-intl";

const ContactInfo = () => {
  const t = useTranslations("ContactInfo");

  return (
    <div className="w-full space-y-6 bg-secondary-500 p-3 md:p-6 rounded-xl md:rounded-2xl text-white flex flex-col justify-center">

      {/* Phone */}
      <div className="flex items-center gap-3">
        <Phone className="text-primary-500" />
        <div>
          <p className="text-sm md:text-base font-semibold">+93 700 123 456</p>
          <p className="text-sm text-gray-100">
            {t("call")}
          </p>
        </div>
      </div>

      {/* Location */}
      <div className="flex items-center gap-3">
        <MapPin className="text-primary-500" />
        <div>
          <p className="text-sm md:text-base font-semibold">Kabul, Afghanistan</p>
          <p className="text-sm text-gray-100">
            {t("location")}
          </p>
        </div>
      </div>

      {/* Hours */}
      <div className="flex items-center gap-3">
        <Clock className="text-primary-500" />
        <div>
          <p className="text-sm md:text-base font-semibold">9AM - 11PM</p>
          <p className="text-sm text-gray-100">
            {t("hours")}
          </p>
        </div>
      </div>

    </div>
  );
};

export default ContactInfo;