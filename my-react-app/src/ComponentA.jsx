import React from "react";

function ComponentA({ data, onChange }) {
  return (
    <div>

      <input
        type="text"
        name="name"
        placeholder="Enter Name"
        value={data.name}
        onChange={onChange}
      />

      <br /><br />

      <input
        type="email"
        name="email"
        placeholder="Enter Email"
        value={data.email}
        onChange={onChange}
      />

    </div>
  );
}

export default ComponentA;