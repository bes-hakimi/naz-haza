
interface ProfileInfoListProps {
  items: Array<{
    label: string;
    value: string | number;
  }>;
}

const ProfileInfoList = ({ items }: ProfileInfoListProps) => {
  return (
    <div className="grid gap-4 sm:grid-cols-2">
      {items.map((item) => (
        <div
          key={item.label}
          className="rounded-lg border border-gray-200 dark:border-gray-700 bg-gray-50 dark:bg-gray-800 p-4"
        >
          <p className="text-xs font-semibold uppercase tracking-[0.18em] text-gray-400 dark:text-gray-300">
            {item.label}
          </p>
          <p className="mt-2 text-base font-semibold text-gray-900 dark:text-gray-400">
            {item.value}
          </p>
        </div>
      ))}
    </div>
  );
};

export default ProfileInfoList;
