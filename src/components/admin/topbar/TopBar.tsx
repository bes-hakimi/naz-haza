import SidebarToggleButton from "./SidebarToggleButton";
import TopBarLogo from "./TopBarLogo";
import NotificationButton from "./NotificationButton";
import HomeButton from "./HomeButton";
import UserMenu from "./UserMenu";

interface TopBarProps {
  onMenuClick: () => void;
}

export default function TopBar({
  onMenuClick,
}: TopBarProps) {
  return (
    <header className="bg-white fixed top-0 left-0 w-full border-b border-gray-200 z-50">
      <div className="h-16 px-4 flex items-center justify-between">

        {/* Left side (RTL-aware) */}
        <div className="flex items-center gap-3">
            
          <div className="hidden md:block">
            <SidebarToggleButton onClick={onMenuClick} />
          </div>

          {/* Logo فقط دسکتاپ */}
          <div className="hidden lg:block">
            <TopBarLogo />
          </div>

           <HomeButton />
        </div>

        {/* Right side */}
        <div className="flex items-center gap-2 md:gap-3">
          <NotificationButton />
          <UserMenu />
        </div>

      </div>
    </header>
  );
}