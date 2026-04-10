interface HeroContentProps {
  title: string;
  subtitle: string;
  ctaText: string;
}

const HeroContent = ({ title, subtitle, ctaText }: HeroContentProps) => {
  return (
    <div className="relative z-10 text-center text-white px-4">
      <h1 className="text-4xl md:text-6xl font-bold leading-tight">
        {title}
      </h1>

      <p className="mt-4 text-lg md:text-xl text-gray-200">
        {subtitle}
      </p>

      <button className="mt-6 px-6 py-3 bg-primary-500 hover:bg-primary-600 transition rounded-lg text-white font-semibold">
        {ctaText}
      </button>
    </div>
  );
};

export default HeroContent;