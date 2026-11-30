import { useSelector } from "react-redux";
import usePopularVidoes from "../hooks/usePopularVidoes";
import VideoCard from "./VideoCard";
import { Link } from "react-router-dom";

const VideoContainer = () => {
  usePopularVidoes();

  const { popularVideos, searchedVideos } = useSelector(
    (store) => store.youtube,
  );

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-x-4 gap-y-8 p-4">
      {searchedVideos?.length > 0
        ? searchedVideos?.map((video) => (
            <Link key={video.id?.videoId} to={`/watch?v=${video.id?.videoId}`}>
              <VideoCard video={video} />
            </Link>
          ))
        : popularVideos?.map((video) => (
            <Link key={video.id} to={`/watch?v=${video.id}`}>
              <VideoCard video={video} />
            </Link>
          ))}
    </div>
  );
};

export default VideoContainer;
