import Image from "next/image";
import { useTranslations } from "next-intl";
import FooterSocials from "./FooterSocials";

const FooterBrand = () => {
  const t = useTranslations("Footer");

  return (
    <div>
      <div className="w-fit rounded-md bg-white p-2 md:rounded-lg">
        <Image
          src="/images/logo/naz-haza-light.png"
          alt="logo"
          width={60}
          height={40}
          className="h-auto w-8 sm:w-10 md:w-12"
        />
      </div>

      <p className="mt-4 text-sm leading-6 text-gray-400">
        {t("description")}
      </p>

      <FooterSocials />
    </div>
  );
};

export default FooterBrand;