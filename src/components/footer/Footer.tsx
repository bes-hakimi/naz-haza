"use client";

import FooterBrand from "./FooterBrand";
import FooterLinks from "./FooterLinks";
import FooterContact from "./FooterContact";
import FooterBottom from "./FooterBottom";
import ScrollToTopButton from "./ScrollToTopButton";

const Footer = () => {
  return (
    <footer className="bg-gray-900 text-gray-300 md:mt-16 pb-24 md:pb-0">
      <div className="mx-auto grid max-w-7xl grid-cols-1 gap-4 px-6 py-12 md:grid-cols-3 md:gap-6 xl:gap-10">
        <FooterBrand />

        <div className="grid grid-cols-2 gap-4">
          <FooterLinks />

          <div className="md:hidden">
            <FooterContact />
          </div>
        </div>

        <div className="hidden md:block">
          <FooterContact />
        </div>
      </div>

      <FooterBottom />

      <ScrollToTopButton />
    </footer>
  );
};

export default Footer;