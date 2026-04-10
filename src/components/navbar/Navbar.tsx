
import Image from "next/image";
import LangSwitcher from "../LangSwitcher";

const Navbar = () => {
  return (
    <nav className="w-full bg-white shadow-md py-4 px-8 flex justify-between items-center">
      <div className="flex items-center gap-4">
        <Image src="/images/logo/logo.png" alt="Gull Yakh logo" width={60} height={48} />
        <LangSwitcher />
      </div>

      <ul className="flex gap-6 text-gray-700">
        <li className="hover:text-red-600 cursor-pointer">Home</li>
        <li className="hover:text-red-600 cursor-pointer">Menu</li>
        <li className="hover:text-red-600 cursor-pointer">About</li>
        <li className="hover:text-red-600 cursor-pointer">Contact</li>
      </ul>
    </nav>
  );
};

export default Navbar;
