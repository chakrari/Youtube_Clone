import { useDispatch, useSelector } from "react-redux";
import { YOUTUBE_GLOBAL_KEY } from "../utils/constants";
import { setSearchedVideos } from "../utils/youtubeSlice";
import { cacheSearchedItems } from "../utils/searchSlice";
import axios from "axios";
import { useEffect } from "react";
import { SEARCHQUERY_ITEM_API_KEY } from "../utils/constants"

const useSearchedItems = (searchQuery) => {
  const dispatch = useDispatch();

  const cachedItems = useSelector((store) => store.cacheSuggestions.results);

  const fetchSearchedItems = async () => {
    try {
      const response = await axios.get(
        `${SEARCHQUERY_ITEM_API_KEY}${encodeURIComponent(searchQuery)}&type=video&maxResults=50&key=${YOUTUBE_GLOBAL_KEY}`,
      );
      const items = response?.data?.items;
      dispatch(setSearchedVideos(items));
      dispatch(cacheSearchedItems({ [searchQuery]: items }));
    } catch (error) {
      console.error("error fetching youtube videos", error);
    }
  };

  useEffect(() => {
    if (!searchQuery) return;

    if (cachedItems[searchQuery]) {
      dispatch(setSearchedVideos(cachedItems[searchQuery]));
    } else {
      fetchSearchedItems();
    }
  }, [searchQuery]);
};

export default useSearchedItems;
