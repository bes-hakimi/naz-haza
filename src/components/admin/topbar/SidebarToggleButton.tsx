import { FiMenu } from 'react-icons/fi';

interface SidebarToggleButtonProps {
  onClick: () => void;
}

export default function SidebarToggleButton({
  onClick,
}: SidebarToggleButtonProps) {
  return (
    <button
      onClick={onClick}
      className="flex p-2 rounded-lg hover:bg-gray-100 transition-colors"
    >
      <FiMenu className="w-5 h-5 text-gray-600" />
    </button>
  );
}