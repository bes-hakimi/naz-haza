"use client";

import Image from "next/image";
import { useTranslations } from "next-intl";
import { Phone, MapPin } from "lucide-react";
import { FaFacebook, FaInstagram, FaTwitter } from "react-icons/fa";
import ScrollToTopButton from "./ScrollToTopButton";

const Footer = () => {
    const t = useTranslations("Footer");

    return (
        <footer className="bg-gray-900 text-gray-300 md:mt-16">
            <div className="max-w-7xl mx-auto px-6 py-12 grid grid-cols-1 md:grid-cols-3 gap-10">

                {/* Brand */}
                <div>
                    <div className="p-2 bg-white w-fit rounded-lg">
                        <Image
                            src="/images/logo/logo.png"
                            alt="logo"
                            width={60}
                            height={40}
                        />
                    </div>

                    <p className="mt-4 text-sm text-gray-400 leading-6">
                        {t("description")}
                    </p>

                    {/* Social */}
                    <div className="flex gap-4 mt-5">
                        <FaFacebook className="hover:text-primary-500 cursor-pointer transition" />
                        <FaInstagram className="hover:text-primary-500 cursor-pointer transition" />
                        <FaTwitter className="hover:text-primary-500 cursor-pointer transition" />
                    </div>
                </div>

                {/* Quick Links */}
                <div>
                    <h3 className="text-white font-semibold mb-4">
                        {t("quickLinks")}
                    </h3>

                    <ul className="space-y-2 text-sm">
                        <li className="hover:text-primary-500 cursor-pointer transition">
                            Home
                        </li>
                        <li className="hover:text-primary-500 cursor-pointer transition">
                            Menu
                        </li>
                        <li className="hover:text-primary-500 cursor-pointer transition">
                            About
                        </li>
                        <li className="hover:text-primary-500 cursor-pointer transition">
                            Contact
                        </li>
                    </ul>
                </div>

                {/* Contact */}
                <div>
                    <h3 className="text-white font-semibold mb-4">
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

            </div>

            {/* Bottom */}
            <div className="border-t border-gray-800 py-4 text-center text-sm text-gray-500">
                © {new Date().getFullYear()} Gull Yakh. {t("rights")}
            </div>

            <ScrollToTopButton />
        </footer>
    );
};

export default Footer;