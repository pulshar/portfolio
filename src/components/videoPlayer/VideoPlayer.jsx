import { useEffect, useRef } from "react";

const VideoPlayer = () => {
  const videoRef = useRef(null);

  const playVideo = () => {
    videoRef.current.play();
    videoRef.playbackRate = 0.5;
  };
  const pauseVideo = () => {
    videoRef.current.pause();
  };

  useEffect(() => {
    setTimeout(() => {
      pauseVideo();
    }, 2000);
  }, []);

  return (
    <div onMouseEnter={playVideo} onMouseLeave={pauseVideo}>
      <video ref={videoRef} width="100%" height="100%" autoPlay loop muted>
        <source src="/images/sans-dark.mp4" type="video/mp4" />
      </video>
    </div>
  );
};

export default VideoPlayer;
