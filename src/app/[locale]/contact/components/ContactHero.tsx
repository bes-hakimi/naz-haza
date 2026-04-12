// src/app/[locale]/contact/components/ContactHero.tsx
interface ContactHeroProps {
  badge: string;
  title: string;
  description: string;
}

const ContactHero = ({ badge, title, description }: ContactHeroProps) => {
  return (
    <section className="mt-20 overflow-hidden rounded-xl bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%),linear-gradient(135deg,#7f1d1d_0%,#b91c1c_45%,#f59e0b_100%)] px-6 py-12 text-white shadow-2xl sm:px-10 lg:px-14 lg:py-16">
      <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-1 text-sm font-medium backdrop-blur">
        {badge}
      </span>

      <h1 className="mt-5 max-w-3xl text-2xl font-extrabold tracking-tight sm:text-3xl lg:text-4xl">
        {title}
      </h1>

      <p className="mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
        {description}
      </p>
    </section>
  );
};

export default ContactHero;
