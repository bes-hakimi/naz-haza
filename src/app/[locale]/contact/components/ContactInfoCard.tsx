// src/app/[locale]/contact/components/ContactInfoCard.tsx
import Link from "next/link";

interface ContactInfoCardProps {
  title: string;
  value: string;
  href?: string;
}

const ContactInfoCard = ({ title, value, href }: ContactInfoCardProps) => {
  return (
    <div className="rounded-xl border border-emerald-100 bg-white p-5 shadow-lg ring-1 ring-black/5">
      <h3 className="text-sm font-semibold uppercase tracking-wide text-primary-600">
        {title}
      </h3>

      {href ? (
        <Link
          href={href}
          className="mt-3 block text-base font-medium text-gray-800 transition hover:text-primary-600"
        >
          {value}
        </Link>
      ) : (
        <p className="mt-3 text-base font-medium text-gray-800">{value}</p>
      )}
    </div>
  );
};

export default ContactInfoCard;
