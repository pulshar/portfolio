import { useEffect, useRef } from "react";

const useLocomotiveScroll = () => {
  const scrollRef = useRef(null);
  useEffect(() => {
    (async () => {
      const LocomotiveScroll = (await import("locomotive-scroll")).default;
      scrollRef.current = new LocomotiveScroll({
        autoStart: false,
        lenisOptions: {
          lerp: 0.2,
        },
      });
    })();
    // cleanup phase
    return () => {
      if (scrollRef.current) {
        scrollRef.current.destroy();
      }
    };
  }, []);

  return {
    scroll: scrollRef,
  };
};
export default useLocomotiveScroll;
