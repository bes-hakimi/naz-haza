// src/app/[locale]/contact/components/ContactInfoCard.tsx
import Link from "next/link";

interface ContactInfoCardProps {
  title: string;
  value: string;
  href?: string;
}

const ContactInfoCard = ({ title, value, href }: ContactInfoCardProps) => {
  return (
    <div className="rounded-lg md:rounded-xl border border-gray-200 bg-white dark:bg-gray-800 dark:border-gray-700 p-3 md:p-5">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-600 dark:text-primary-400">
        {title}
      </h3>

      {href ? (
        <Link
          href={href}
          className="mt-3 block text-base font-medium text-gray-800 dark:text-gray-300 transition hover:text-primary-600"
        >
          {value}
        </Link>
      ) : (
        <p className="mt-3 text-base font-medium text-gray-800 dark:text-gray-400">{value}</p>
      )}
    </div>
  );
};

export default ContactInfoCard;
