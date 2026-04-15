// src/app/[locale]/(auth)/components/AuthHeader.tsx
interface AuthHeaderProps {
  title: string;
  subtitle: string;
}

const AuthHeader = ({ title, subtitle }: AuthHeaderProps) => {
  return (
    <div>
      <h2 className="text-2xl font-black tracking-tight text-gray-900">
        {title}
      </h2>
      <p className="mt-2 text-sm leading-7 text-gray-500">{subtitle}</p>
    </div>
  );
};

export default AuthHeader;
