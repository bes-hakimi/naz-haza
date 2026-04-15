// src/app/[locale]/(auth)/components/AuthShell.tsx
import { ReactNode } from "react";
import AuthShowcase from "./AuthShowcase";

interface AuthShellProps {
  children: ReactNode;
  eyebrow: string;
  title: string;
  description: string;
  sideBadge: string;
  sideTitle: string;
  sideDescription: string;
}

const AuthShell = ({
  children,
  eyebrow,
  title,
  description,
  sideBadge,
  sideTitle,
  sideDescription,
}: AuthShellProps) => {
  return (
    <main className="relative min-h-screen overflow-hidden bg-[linear-gradient(180deg,var(--color-primary-50)_0%,white_45%,var(--color-secondary-50)_100%)]">
      <div className="pointer-events-none absolute inset-0">
        <div className="absolute left-[-10rem] top-[-8rem] h-[26rem] w-[26rem] rounded-full bg-primary-300/30 blur-3xl" />
        <div className="absolute bottom-[-8rem] right-[-8rem] h-[28rem] w-[28rem] rounded-full bg-secondary-300/35 blur-3xl" />
        <div className="absolute left-1/2 top-1/3 h-64 w-64 -translate-x-1/2 rounded-full bg-primary-200/20 blur-3xl" />
      </div>

      <div className="relative mx-auto grid min-h-screen max-w-7xl items-center gap-8 px-4 py-8 sm:px-6 lg:grid-cols-[0.95fr_1.05fr] lg:px-8">
        <section className="order-2 lg:order-1">
          <div className="mx-auto max-w-xl rounded-[2rem] border border-white/60 bg-white/75 p-6 shadow-[0_30px_90px_rgba(252,5,112,0.12)] backdrop-blur-2xl sm:p-8 lg:p-10">
            <span className="inline-flex rounded-full border border-primary-200 bg-primary-50 px-4 py-1 text-xs font-semibold uppercase tracking-[0.24em] text-primary-700">
              {eyebrow}
            </span>

            <h1 className="mt-5 text-4xl font-black tracking-tight text-gray-900 sm:text-5xl">
              {title}
            </h1>

            <p className="mt-4 max-w-lg text-sm leading-7 text-gray-600 sm:text-base">
              {description}
            </p>

            <div className="mt-8">{children}</div>
          </div>
        </section>

        <section className="order-1 lg:order-2">
          <AuthShowcase
            badge={sideBadge}
            title={sideTitle}
            description={sideDescription}
          />
        </section>
      </div>
    </main>
  );
};

export default AuthShell;
