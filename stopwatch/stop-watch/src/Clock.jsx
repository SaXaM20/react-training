import React, { useEffect, useState } from "react";
function LiveClock() {
  const [time, setTime] = useState(new Date());
  useEffect(() => {
    const interval = setInterval(() => {
      setTime(new Date());
    }, 1000);
    return () => clearInterval(interval);
  }, []);
  const date = time.toLocaleDateString(undefined, {
    weekday: "long",
    day: "numeric",
    month: "long",
    year: "numeric"
  });
  return (
    <div>
      <div className="clock-header">
        <h3>Live Clock</h3>
        <span className="live">Live</span>
      </div>
      <p className="date">{date}</p>
      <h1 className="clock-time">
        {time.toLocaleTimeString()}
      </h1>
    </div>
  );
}
export default LiveClock;