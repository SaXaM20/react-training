import React from "react";
import LiveClock from "./Clock";
import Timer from "./Timer";
import Stopwatch from "./Stopwatch";
import "./App.css";
function App() {
  return (
    <div className="dashboard">
      <h1 className="title">LiveWatch</h1>
      <p className="subtitle">Clock • Timer • Stopwatch</p>

      <div className="clock-card">
        <LiveClock />
      </div>
      <div className="bottom-grid">
        <Timer />
        <Stopwatch />
      </div>

    </div>
  );
}
export default App;