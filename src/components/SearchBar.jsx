import { useState, useEffect, useRef } from "react";
import { Search, Mic } from "lucide-react";
import { YOUTUBE_SEARCH_API_KEY } from "../utils/constants";
import axios from "axios";
import { useDispatch, useSelector } from "react-redux";
import { cacheResults } from "../utils/searchSlice";
import useSearchedItems from "../hooks/useSearchedItems";

const SearchBar = () => {
  const [suggestions, setSuggestions] = useState([]);
  const [showDropdown, setShowDropdown] = useState(true);
  const [searchQuery, setSearchQuery] = useState("");
  const [selectedQuery, setSelectedQuery] = useState("");
  const skipFetch = useRef(false);
  const blurTimeout = useRef(null);

  const dispatch = useDispatch();

  const cacheSearchQuery = useSelector(
    (store) => store.cacheSuggestions.suggestions,
  );

  const handleChange = (e) => setSearchQuery(e.target.value);

  const handleClick = (text) => {
    skipFetch.current = true;
    setSearchQuery(text);
    setSelectedQuery(text);
    setShowDropdown(false);
  };

  useSearchedItems(selectedQuery);

  const handleBlur = () => {
    blurTimeout.current = setTimeout(() => setShowDropdown(false), 200);
  };

  const handleFocus = () => {
    if (blurTimeout.current) clearTimeout(blurTimeout.current);
    setShowDropdown(true);
  };

  useEffect(() => {
    const handleScroll = () => setShowDropdown(false);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (skipFetch.current) {
      skipFetch.current = false;
      return;
    }
    if (searchQuery === "") return;

    // if cache includes that searchquery then do not fetch it should come from redux

    if (cacheSearchQuery[searchQuery]) {
      setSuggestions(cacheSearchQuery[searchQuery]);
      setShowDropdown(true);
    }

    //else fetch it
    else {
      const timeout = setTimeout(async () => {
        const response = await axios.get(YOUTUBE_SEARCH_API_KEY + searchQuery);
        setSuggestions(response?.data[1]);
        setShowDropdown(true);
        dispatch(
          cacheResults({
            [searchQuery]: response?.data[1],
          }),
        );
      }, 200);

      return () => clearTimeout(timeout);
    }
  }, [searchQuery]);

  return (
    <div className="flex items-center">
      <div className="relative">
        <input
          type="text"
          value={searchQuery}
          onChange={handleChange}
          onBlur={handleBlur}
          onFocus={handleFocus}
          onClick={handleFocus}
          placeholder="Search"
          className="border border-gray-300 rounded-l-full w-96 px-4 py-2 text-sm focus:outline-none focus:border-blue-500"
        />
        {searchQuery !== "" && showDropdown && suggestions.length > 0 && (
          <ul className="absolute top-full left-0 w-[25vw] bg-white border border-gray-200 rounded-xl shadow-lg mt-1 z-50 max-h-96 overflow-y-auto">
            {suggestions.map((item, index) => (
              <li
                key={index}
                className="flex items-center gap-3 px-4 py-2 hover:bg-gray-100 cursor-pointer text-sm"
                onClick={() => handleClick(item)}
              >
                <Search size={14} className="text-gray-400 shrink-0" />
                {item}
              </li>
            ))}
          </ul>
        )}
      </div>
      <button className="border border-gray-300 border-l-0 rounded-r-full px-5 py-2.25 bg-gray-100 hover:bg-gray-200">
        <Search size={18} onClick={() => setShowDropdown(false)} />
      </button>
      <button className="ml-2 w-10 h-10 rounded-full bg-gray-100 hover:bg-gray-200 flex items-center justify-center">
        <Mic size={18} />
      </button>
    </div>
  );
};

export default SearchBar;
