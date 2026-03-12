import React, { useState, useRef } from "react";
function Timer() {
  const [seconds, setSeconds] = useState(0);
  const ref = useRef(null);
  const start = () => {
    if (!ref.current) {
      ref.current = setInterval(() => {
        setSeconds(prev => {
          if (prev <= 1) {
            clearInterval(ref.current);
            ref.current = null;
            return 0;
          }
          return prev - 1;
        });
      }, 1000);
    }
  };
  const reset = () => {
    clearInterval(ref.current);
    ref.current = null;
    setSeconds(0);
  };
  const setPreset = (min) => {
    setSeconds(min * 60);
  };
  const format = () => {
    const m = ("0" + Math.floor(seconds / 60)).slice(-2);
    const s = ("0" + (seconds % 60)).slice(-2);
    return `${m}:${s}:00`;
  };
  return (
    <div className="card">

      <h3>Timer</h3>
      <p className="desc">Countdown with start/pause</p>

     <div className="time">{format()}</div>

      <div className="controls">
        <button onClick={start}>Start</button>
        <button onClick={reset}>Reset</button>
      </div>
      <div className="preset">
        <button onClick={() => setPreset(1)}>1 min</button>
        <button onClick={() => setPreset(5)}>5 min</button>
        <button onClick={() => setPreset(10)}>10 min</button>
        <button onClick={() => setPreset(25)}>25 min</button>
      </div>
    </div>
  );
}
export default Timer;