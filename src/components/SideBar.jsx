import {
  Home,
  Clapperboard,
  PlaySquare,
  Library,
  History,
  Music2,
  Trophy,
  Gamepad2,
  Newspaper,
  GraduationCap,
  Shirt,
  Sparkles,
  Laugh,
  Clock,
  ThumbsUp,
  Zap,
  User
} from "lucide-react";
import { useSelector } from "react-redux";
import { useLocation } from "react-router-dom";

const items = [
  { icon: Home, label: "Home" },
  { icon: Clapperboard, label: "Shorts" },
  { icon: PlaySquare, label: "Subscriptions" },
  { icon: Library, label: "Library" },
  { icon: History, label: "History" },
  { icon: Music2, label: "Music" },
  { icon: Trophy, label: "Sports" },
  { icon: Gamepad2, label: "Gaming" },
  { icon: Newspaper, label: "News" },
  { icon: GraduationCap, label: "Learning" },
  { icon: Shirt, label: "Fashion" },
  { icon: Sparkles, label: "Beauty" },
  { icon: Laugh, label: "Comedy" },
  { icon: Clock, label: "Recently Uploaded" },
  { icon: Clock, label: "Watch Later" },
  { icon: ThumbsUp, label: "Liked Videos" },
];

const closedSidebarItems = [
    { icon: Home, label: "Home" },
    { icon: Zap, label: "Shorts" },
    { icon: PlaySquare, label: "Subscriptions" },
    {icon: User, label: "Profile" }
    
]


const SideBar = () => {


const toggleSideBar = useSelector(store => store.app.isMenuOpen)
  const { pathname } = useLocation();
  const isWatchPage = pathname === "/watch";

  if (isWatchPage && !toggleSideBar) return null;


  return (
    <div className={`h-screen overflow-y-auto py-3 px-2 bg-white sticky top-0 shrink-0 ${toggleSideBar ? 'w-56' : 'w-20'}`}>
      {toggleSideBar ? (
        <ul className="flex flex-col gap-1">
          {items.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex items-center gap-4 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100 text-sm font-medium text-gray-800"
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      ) : (
        <ul className="flex flex-col gap-1">
          {closedSidebarItems.map(({ icon: Icon, label }) => (
            <li
              key={label}
              className="flex flex-col gap-1 px-3 py-2 rounded-xl cursor-pointer hover:bg-gray-100 text-xs font-medium text-gray-800"
            >
              <Icon size={20} strokeWidth={1.8} />
              <span>{label}</span>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default SideBar;
