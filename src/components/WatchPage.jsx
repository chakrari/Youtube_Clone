import { useEffect, useState } from "react";
import { useDispatch, useSelector } from "react-redux";
import { useSearchParams } from "react-router-dom";
import { closeMenu, restoreMenu } from "../utils/appSlice";
import CommentsContainer from "./CommentsContainer";
import useLiveChatMessages from "../hooks/useLiveChatMessage";
import { addMessage } from "../utils/liveChatSlice";

const WatchPage = () => {
  const [searchParams] = useSearchParams();
  const videoId = searchParams.get("v");

  const dispatch = useDispatch();
  const [activeTab, setActiveTab] = useState("Recommendations");
  const [userMessage, setUserMessage] = useState("");

  const liveChatMessages = useSelector((store) => store.liveChat.messages);

  useEffect(() => {
    dispatch(closeMenu());

    return () => {
      dispatch(restoreMenu());
    };
  }, []);

  useLiveChatMessages(activeTab === "Live Chat");

  const handleSend = () => {
    if (!userMessage.trim()) return;
    dispatch(
      addMessage({
        id: `user-${Date.now()}`,
        authorDetails: {
          displayName: "Current User",
          profileImageUrl: "https://via.placeholder.com/100",
        },
        snippet: {
          textMessageDetails: {
            messageText: userMessage,
          },
        },
      }),
    );
    setUserMessage("");
  };


  return (
    <div className="flex gap-4 px-4 py-3 bg-white min-h-screen">
      {/* Left - Video + Info */}
      <div className="flex-1 min-w-0">
        <iframe
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1`}
          allowFullScreen
          allow="autoplay"
          className="w-full aspect-video rounded-xl"
        />
        <div className="mt-3">
          <h1 className="text-base font-semibold leading-snug">Video Title</h1>
          <div className="flex items-center justify-between mt-3 flex-wrap gap-2">
            <div className="flex items-center gap-3">
              <div className="w-9 h-9 rounded-full bg-red-500 flex items-center justify-center text-white text-sm font-bold shrink-0">
                Y
              </div>
              <div>
                <p className="text-sm font-medium">Channel Name</p>
                <p className="text-xs text-gray-500">1M subscribers</p>
              </div>
              <button className="ml-2 bg-black text-white text-sm font-medium px-3 py-1.5 rounded-full hover:bg-gray-800">
                Subscribe
              </button>
            </div>
            <div className="flex items-center gap-2">
              <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm font-medium">
                👍 Like
              </button>
              <button className="flex items-center gap-1 bg-gray-100 hover:bg-gray-200 px-3 py-1.5 rounded-full text-sm font-medium">
                ↗ Share
              </button>
            </div>
          </div>
          <div className="mt-2 font-bold">
            <CommentsContainer />
          </div>
        </div>
      </div>

      {/* Right - Live Chat / Recommendations */}
      <div className="w-80 shrink-0 hidden lg:flex lg:flex-col gap-2">
        {/* Toggle Buttons */}
        <div className="flex border-b border-gray-200">
          {["Live Chat", "Recommendations"].map((tab) => (
            <button
              key={tab}
              onClick={() => setActiveTab(tab)}
              className={`flex-1 py-2 text-sm font-medium transition-colors ${
                activeTab === tab
                  ? "border-b-2 border-black text-black"
                  : "text-gray-500 hover:text-black"
              }`}
            >
              {tab}
            </button>
          ))}
        </div>

        {/* Tab Content */}
        {activeTab === "Recommendations" ? (
          <div className="flex flex-col gap-2">
            {[...Array(8)].map((_, i) => (
              <div
                key={i}
                className="flex gap-2 cursor-pointer hover:bg-gray-50 rounded-xl p-1"
              >
                <div className="w-40 aspect-video bg-gray-200 rounded-lg shrink-0" />
                <div className="flex flex-col justify-start pt-1">
                  <p className="text-xs font-medium line-clamp-2 leading-snug">
                    Recommended Video {i + 1}
                  </p>
                  <p className="text-xs text-gray-500 mt-1">Channel Name</p>
                  <p className="text-xs text-gray-500">1M views</p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="flex flex-col h-150 border border-gray-200 rounded-xl overflow-hidden">
            <div className="flex-1 overflow-y-auto p-3 flex flex-col gap-2">
              {liveChatMessages.length === 0 ? (
                <div className="flex-1 flex items-center justify-center text-sm text-gray-400">
                  No live chat found for this video
                </div>
              ) : (
                liveChatMessages.map((msg) => (
                  <div key={msg.id} className="flex gap-2 text-sm items-start">
                    <img
                      src={msg.profile}
                      className="w-7 h-7 rounded-full shrink-0"
                    />
                    <div>
                      <span className="font-semibold text-gray-500 block">
                        {msg?.name}
                      </span>
                      <span>{msg?.messageText}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
            <div className="flex items-center gap-2 p-2 border-t border-gray-200">
              <input
                type="text"
                value={userMessage}
                onChange={(e) => setUserMessage(e.target.value)}
                placeholder="Chat..."
                onKeyDown={(e) => e.key === 'Enter' && handleSend()}
                className="flex-1 text-sm border border-gray-300 rounded-full px-3 py-1.5 focus:outline-none focus:border-blue-400"
              />
              <button
                className="text-sm font-medium text-blue-600 hover:text-blue-800 cursor-pointer"
                onClick={handleSend}
              >
                Send
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default WatchPage;
