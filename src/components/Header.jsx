import { Menu } from "lucide-react";
import YoutubeIcon from "../assets/youtube.png";
import { useDispatch } from "react-redux";
import { toggleMenu } from "../utils/appSlice";
import SearchBar from "./SearchBar";
import NavIcons from "./NavIcons";

const Header = () => {
  const dispatch = useDispatch();

  return (
    <div className="flex items-center justify-between px-4 py-2 bg-white sticky top-0 z-50 h-14">
      {/* Left */}
      <div className="flex items-center gap-4">
        <Menu
          className="cursor-pointer hover:bg-gray-100 rounded-full p-1"
          size={32}
          onClick={() => dispatch(toggleMenu())}
        />
        <img src={YoutubeIcon} alt="Youtube Icon" className="h-10" />
      </div>

      {/* Center */}
      <SearchBar />

      {/* Right */}
      <NavIcons />
    </div>
  );
};

export default Header;
