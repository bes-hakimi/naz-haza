"use client";

import ContactForm from "./ContactForm";
import ContactInfo from "./ContactInfo";
import { useTranslations } from "next-intl";

const Contact = () => {
    const t = useTranslations("Contact");

    return (
        <section>
            {/* Header */}
            <div className="text-center mb-12">
                <h2 className="text-3xl font-bold">
                    {t("title")}
                </h2>
                <p className="text-gray-500 mt-2">
                    {t("subtitle")}
                </p>
            </div>

            {/* Content */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-10 w-full">
                <ContactInfo />
                <div className="col-span-2">
                    <ContactForm />
                </div>
            </div>
        </section>
    );
};

export default Contact;