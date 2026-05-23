"use client";

import { Testimonial } from "@/src/types/testimonials";
import { useLocale } from "next-intl";
import { Star } from "lucide-react";
import Image from "next/image";

interface Props {
    item: Testimonial;
}

const TestimonialCard = ({ item }: Props) => {
    const locale = useLocale() as "en" | "fa";

    return (
        <div className="bg-white dark:bg-gray-800 dark:border dark:border-gray-700 p-3 md:p-6 rounded-xl md:shadow-md hover:shadow-xl transition relative">
            {/* Rating */}
            <div className="flex gap-1 text-yellow-500 mb-3">
                {Array.from({ length: item.rating }).map((_, i) => (
                    <Star key={i} size={16} fill="currentColor" />
                ))}
            </div>

            {/* Message */}
            <p className="text-gray-600 text-xs sm:text-sm leading-6 dark:text-gray-400">
                “{item.message[locale]}”
            </p>

            {/* User */}
            <div className="flex items-center gap-3 mt-5">
                {item.image && (
                    <div className="w-12 h-12 rounded-full overflow-hidden shrink-0">
                        <Image
                            src={item.image}
                            alt={item.name}
                            width={48}
                            height={48}
                            className="w-full h-full object-cover"
                        />
                    </div>
                )}

                <div>
                    <h4 className="text-sm md:text-basefont-semibold text-gray-800 dark:text-gray-300">
                        {item.name}
                    </h4>

                    {item.role && (
                        <p className="text-xs text-gray-500 dark:text-gray-400">
                            {item.role[locale]}
                        </p>
                    )}
                </div>
            </div>
        </div>
    );
};

export default TestimonialCard;