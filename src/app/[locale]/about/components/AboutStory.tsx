// src/app/[locale]/about/components/AboutStory.tsx
import Image from "next/image";

interface AboutStoryProps {
  title: string;
  paragraphOne: string;
  paragraphTwo: string;
}

const AboutStory = ({
  title,
  paragraphOne,
  paragraphTwo,
}: AboutStoryProps) => {
  return (
    <section className="grid gap-8 rounded-xl bg-white dark:bg-black p-6 ring-1 ring-black/5 dark:ring-gray-700 md:grid-cols-2 md:p-8">
      <div className="relative min-h-80 overflow-hidden rounded-xl">
        <Image
          src="/images/about/about-main.jpg"
          alt={title}
          fill
          className="object-cover"
        />
      </div>

      <div className="flex flex-col justify-center">
        <h2 className="text-3xl font-bold tracking-tight text-gray-900 dark:text-gray-300">
          {title}
        </h2>
        <p className="mt-4 text-sm leading-8 text-gray-600 dark:text-gray-400 sm:text-base">
          {paragraphOne}
        </p>
        <p className="mt-4 text-sm leading-8 text-gray-600 dark:text-gray-400 sm:text-base">
          {paragraphTwo}
        </p>
      </div>
    </section>
  );
};

export default AboutStory;
