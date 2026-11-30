import { Bell, User } from "lucide-react";

const NavIcons = () => (
  <div className="flex items-center gap-3">
    <Bell className="cursor-pointer hover:bg-gray-100 rounded-full p-1" size={32} />
    <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-white cursor-pointer">
      <User size={18} />
    </div>
  </div>
);

export default NavIcons;
