// src/components/menu/MenuHero.tsx
interface MenuHeroProps {
  badge: string;
  title: string;
  description: string;
}

const MenuHero = ({ badge, title, description }: MenuHeroProps) => {
  return (
   <div className="mt-20 overflow-hidden rounded-xl bg-[radial-gradient(circle_at_top_left,rgba(255,255,255,0.18),transparent_35%),linear-gradient(135deg,#7f1d1d_0%,#b91c1c_45%,#f59e0b_100%)] p-4 xl:px-6 xl:py-12 text-white sm:px-10 lg:px-14 lg:py-16">

      <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-2 md:px-4 py-1 text-xs md:text-sm font-medium backdrop-blur">
        {badge}
      </span>

      <h1 className="mt-2 md:mt-4 text-lg sm:text-xl md:text-4xl font-extrabold tracking-tight">
        {title}
      </h1>

      <p className="sm:mt-2 md:mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
        {description}
      </p>
    </div>
  );
};

export default MenuHero;
