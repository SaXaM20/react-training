import React, { useState } from "react";
import ComponentA from "./ComponentA";
import ComponentB from "./ComponentB";

function App() {

  const [task, setTask] = useState({
    name: "",
    email: "",
    age: ""
  });

  const handleChange = (e) => {
    const { name, value } = e.target;

    setTask((prev) => ({
      ...prev,
      [name]: value
    }));
  };

  const addTask = () => {
    console.log("Task Data:", task);
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>Todo Form</h2>

      <ComponentA data={task} onChange={handleChange} />
      <ComponentB data={task} onChange={handleChange} />

      <br />

      <button onClick={addTask}>Add Task</button>

    </div>
  );
}

export default App;