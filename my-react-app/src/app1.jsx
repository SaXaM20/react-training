import React from "react";
import Clock from "./components/clock";
import Stopwatch from "./components/stopwatch";
import Timer from "./components/timer";
import "./app1.css";
function App() {
  return (
    <div className="container">
      <div className="clockBox">
        <Clock />
      </div>
      <div className="bottomSection">
        <div className="box">
          <Stopwatch />
        </div>
        <div className="box">
          <Timer />
        </div>
      </div>
    </div>
  );
}
export default App;