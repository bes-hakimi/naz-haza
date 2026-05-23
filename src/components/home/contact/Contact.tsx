"use client";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import { useTranslations } from "next-intl";

const Contact = () => {
    const t = useTranslations("Contact");

    return (
        <section>
            {/* Header */}
            <div className="text-center mb-5 md:mb-10">
                <h2 className="text-base sm:text-lg md:text-2xl font-bold">
                    {t("title")}
                </h2>
                <p className="text-sm md:text-base text-gray-500 mt-1 md:mt-2">
                    {t("subtitle")}
                </p>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-3 md:gap-10 w-full">
                <div className="md:col-span-1 w-full">
                <ContactInfo />
                </div>
                <div className="md:col-span-2">
                    <ContactForm />
                </div>
            </div>
        </section>
    );
};

export default Contact;