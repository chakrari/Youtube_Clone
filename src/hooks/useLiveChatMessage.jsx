import { useEffect } from "react";
import axios from "axios";
import {
  LIVE_CHAT_ID,
  YOUTUBE_GLOBAL_KEY,
  LIVE_CHAT_ID_API,
  LIVE_CHAT_MESSAGE_API_KEY,
} from "../utils/constants";
import { useDispatch } from "react-redux";
import { addMessage } from "../utils/liveChatSlice";

const useLiveChatMessages = (isActive) => {
  const dispatch = useDispatch();

  useEffect(() => {
    if (!isActive) return;

    let activeLiveChatId = null;
    let nextPageToken = null;
    let interval = null;

    const fetchMessages = async () => {
      try {
        if (!activeLiveChatId) {
          const videoRes = await axios.get(
            `${LIVE_CHAT_ID_API}${LIVE_CHAT_ID}&key=${YOUTUBE_GLOBAL_KEY}`,
          );
          activeLiveChatId =
            videoRes?.data?.items?.[0]?.liveStreamingDetails?.activeLiveChatId;
          if (!activeLiveChatId) {
            console.warn("No active live chat found for this video");
            clearInterval(interval);
            return;
          }
        }

        const url = `${LIVE_CHAT_MESSAGE_API_KEY}${activeLiveChatId}&part=snippet,authorDetails&key=${YOUTUBE_GLOBAL_KEY}${nextPageToken ? `&pageToken=${nextPageToken}` : ""}`;
        const chatRes = await axios.get(url);
        nextPageToken = chatRes?.data?.nextPageToken;
        // console.log(nextPageToken)
        chatRes?.data?.items?.forEach((item) => dispatch(addMessage(item)));
      } catch (error) {
        console.error("error fetching live chat messages : ", error);
      }
    };

    fetchMessages();
    interval = setInterval(fetchMessages, 5000);

    return () => clearInterval(interval);
  }, [isActive]);
};

export default useLiveChatMessages;
