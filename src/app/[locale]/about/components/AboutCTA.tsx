// src/app/[locale]/about/components/AboutCTA.tsx
import Link from "next/link";

interface AboutCTAProps {
  title: string;
  description: string;
  buttonLabel: string;
}

const AboutCTA = ({ title, description, buttonLabel }: AboutCTAProps) => {
  return (
    <section className="rounded-xl bg-gray-950 dark:bg-black dark:border dark:border-gray-700 px-6 py-12 text-white shadow-2xl md:px-10">
      <h2 className="text-3xl font-bold tracking-tight dark:text-gray-300">{title}</h2>
      <p className="mt-4 max-w-2xl text-sm leading-8 text-white/75 sm:text-base dark:text-gray-400">
        {description}
      </p>

      <Link
        href="/menu"
        className="mt-6 inline-flex rounded-full bg-primary-500 px-6 py-3 text-sm font-semibold text-white transition hover:bg-primary-600"
      >
        {buttonLabel}
      </Link>
    </section>
  );
};

export default AboutCTA;
