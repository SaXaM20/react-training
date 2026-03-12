import React, { useState, useRef, useEffect } from "react";
function Stopwatch() {
  const [time, setTime] = useState(0);
  const timerRef = useRef(null);

  useEffect(() => {
    return () => {
      if (timerRef.current) clearInterval(timerRef.current);
    };
  }, []);

  const startWatch = () => {
    if (!timerRef.current) {
      timerRef.current = setInterval(() => {
        setTime((prev) => prev + 10);
      }, 10);
    }
  };
  const stopWatch = () => {
    clearInterval(timerRef.current);
    timerRef.current = null;
  };
  const resetWatch = () => {
    stopWatch();
    setTime(0);
  };
  const formatTime = () => {
    const hours = `0${Math.floor(time / 3600000)}`.slice(-2);
    const minutes = `0${Math.floor((time / 60000) % 60)}`.slice(-2);
    const seconds = `0${Math.floor((time / 1000) % 60)}`.slice(-2);
    const milliseconds = `0${Math.floor((time / 10) % 100)}`.slice(-2);
    return `${hours}.${minutes}.${seconds}.${milliseconds}`;
  };
  return (
    <div className="card">
      <h3>Stopwatch</h3>
      <p className="desc">Count up timer</p>
      <div className="time">{formatTime()}</div>
      <div className="controls">
        <button onClick={startWatch}>Start</button>
        <button onClick={stopWatch}>Stop</button>
        <button onClick={resetWatch}>Reset</button>
      </div>
    </div>
  );
}
export default Stopwatch;