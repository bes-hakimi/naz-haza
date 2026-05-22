
import { ReactNode } from "react";

interface ProfileCardProps {
  title: string;
  children: ReactNode;
}

const ProfileCard = ({ title, children }: ProfileCardProps) => {
  return (
    <section className="rounded-xl border border-gray-200 p-6 sm:p-8">
      <h2 className="text-2xl font-bold tracking-tight text-gray-900">
        {title}
      </h2>
      <div className="mt-6">{children}</div>
    </section>
  );
};

export default ProfileCard;
