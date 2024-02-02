import { useState, useEffect } from "react";

const useDateTime = () => {
  const [date, setDate] = useState(new Date());

  useEffect(() => {
    let timer = setInterval(() => setDate(new Date()), 10000);
    return function cleanup() {
      clearInterval(timer);
    };
  }, []);
  return {
    time: date.toLocaleTimeString("en-US", {
      hour: "numeric",
      minute: "numeric",
      hour12: true,
      timeZone: "Europe/Madrid",
      timeZoneName: "short",
    }),
    // date: date.toLocaleDateString(),
  };
};

export default useDateTime;
