import { createContext, useContext, useEffect, useRef } from "react";

export const ScrollContext = createContext(null);

export default function ScrollContextProvider({ children }) {
  const scrollRef = useRef(null);
  useEffect(() => {
    if (window.innerWidth > 960) {
      (async () => {
        const LocomotiveScroll = (await import("locomotive-scroll")).default;
        scrollRef.current = new LocomotiveScroll({
          autoStart: false,
          lenisOptions: {
            lerp: 0.2,
          },
        });
      })();
    }
    // cleanup phase
    return () => {
      if (scrollRef.current) {
        scrollRef.current.destroy();
      }
    };
  }, []);
  return (
    <ScrollContext.Provider value={{ scroll: scrollRef }}>
      {children}
    </ScrollContext.Provider>
  );
}

export function useScrollContext() {
  const context = useContext(ScrollContext);

  if (!context) {
    throw new Error(
      "useScrollContext debe ser utilizado dentro de un ScrollContextProvider"
    );
  }
  return context;
}
