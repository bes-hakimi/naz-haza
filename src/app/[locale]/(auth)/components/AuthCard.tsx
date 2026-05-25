interface AuthCardProps {
  eyebrow: string;
  title: string;
  description: string;
  children: React.ReactNode;
}

const AuthCard = ({
  eyebrow,
  title,
  description,
  children,
}: AuthCardProps) => {
  return (
    <main className="md:min-h-screen md:px-4 md:py-10">
      <div className="mx-auto flex min-h-[80vh] max-w-5xl items-center justify-center">
        <div className="w-full max-w-xl rounded-lg border border-gray-200 dark:border-gray-700 bg-white/85 dark:bg-black p-3 md:p-6 sm:p-8 lg:p-10">
          <span className="inline-flex rounded-full border border-primary-200 dark:border-gray-700 bg-primary-50 dark:bg-gray-800 px-4 py-1 text-xs font-semibold uppercase tracking-[0.2em] text-primary-700 dark:text-primary-200">
            {eyebrow}
          </span>

          <h1 className="mt-3 md:mt-5 text-xl md:text-3xl font-black tracking-tight text-gray-900 dark:text-gray-300 sm:text-4xl">
            {title}
          </h1>

          <p className="md:mt-3 text-sm leading-7 text-gray-600 dark:text-gray-400 sm:text-base">
            {description}
          </p>

          <div className="mt-4 md:mt-8">{children}</div>
        </div>
      </div>
    </main>
  );
};

export default AuthCard;
