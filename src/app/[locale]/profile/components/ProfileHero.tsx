
interface ProfileHeroProps {
  badge: string;
  title: string;
  description: string;
}

const ProfileHero = ({ badge, title, description }: ProfileHeroProps) => {
  return (
    <section className="mt-20 overflow-hidden rounded-2rem bg-[linear-gradient(135deg,var(--color-primary-700)_0%,var(--color-primary-500)_45%,var(--color-secondary-500)_100%)] px-6 py-12 text-white sm:px-10 lg:px-14 lg:py-16 rounded-xl">
      <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] backdrop-blur">
        {badge}
      </span>

      <h1 className="mt-4 text-4xl font-black tracking-tight sm:text-5xl">
        {title}
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
        {description}
      </p>
    </section>
  );
};

export default ProfileHero;
