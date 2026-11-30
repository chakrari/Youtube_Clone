import { useSelector, useDispatch } from 'react-redux';
import axios from "axios";
import { YOUTUBE_API_KEY } from "../utils/constants";
import { useEffect } from "react";
import { setPopularVideos } from "../utils/youtubeSlice";

const usePopularVidoes = () => {
  const dispatch = useDispatch();

  const popularYoutubeVideos = useSelector((store) => store.youtube.popularVideos);

  const fetchYoutubeVideo = async () => {
    try {
      const response = await axios.get(YOUTUBE_API_KEY);
      dispatch(setPopularVideos(response?.data?.items));
    } catch (error) {
      console.error("error fetching youtube videos", error);
    }
  };

  useEffect(() => {
    !popularYoutubeVideos && fetchYoutubeVideo();
  }, []);
};

export default usePopularVidoes;
