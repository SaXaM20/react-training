import React from "react";

function ComponentB({ data, onChange }) {
  return (
    <div>

      <input
        type="number"
        name="age"
        placeholder="Enter Age"
        value={data.age}
        onChange={onChange}
      />

    </div>
  );
}

export default ComponentB;