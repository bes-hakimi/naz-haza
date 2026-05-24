// src/app/[locale]/about/components/AboutCTA.tsx
import Button from "@/src/components/ui/Button";
import Link from "next/link";

interface AboutCTAProps {
  title: string;
  description: string;
  buttonLabel: string;
}

const AboutCTA = ({ title, description, buttonLabel }: AboutCTAProps) => {
  return (
    <section className="rounded-lg md:rounded-xl bg-gray-950 dark:bg-black dark:border dark:border-gray-700 p-4 md:py-8 xl:py-12 text-white md:px-10">
      <h2 className="text-lg md:text-xl xl:text-3xl font-bold tracking-tight dark:text-gray-300">{title}</h2>
      <p className="md:mt-4 max-w-2xl text-xs md:text-sm leading-8 text-white/75 sm:text-base dark:text-gray-400">
        {description}
      </p>

      <Link
        href="/menu"
        className="mt-4 md:mt-6"
      >
        <Button variant="primary" size="md">
        {buttonLabel}
        </Button>
      </Link>
    </section>
  );
};

export default AboutCTA;
