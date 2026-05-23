// src/app/[locale]/contact/components/ContactMap.tsx
interface ContactMapProps {
  title: string;
  description: string;
}

const ContactMap = ({ title, description }: ContactMapProps) => {
  return (
    <section className="rounded-xl bg-white dark:bg-black p-6 shadow-xl ring-1 ring-black/5 dark:ring-gray-700 md:p-8">
      <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-300">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
        {description}
      </p>

      <div className="mt-8 overflow-hidden rounded-lg border border-gray-200">
        <iframe
          src="https://www.google.com/maps?q=Kabul%20Afghanistan&output=embed"
          width="100%"
          height="420"
          loading="lazy"
          allowFullScreen
          referrerPolicy="no-referrer-when-downgrade"
          className="block w-full"
        />
      </div>
    </section>
  );
};

export default ContactMap;
