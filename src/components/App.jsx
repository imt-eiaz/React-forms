import React, { useState } from "react";

function App() {
  const [headingText, setHeading] = useState("");
  const [name, setName] = useState("");

  function handleChange(e) {
    setName(e.target.value);
  }

  function handleClick(e) {
    setHeading(name);
    setName("");
    e.preventDefault();
  }

  return (
    <div className="container">
      <form>
        <h1>Hello {headingText}</h1>
        <input
          onChange={handleChange}
          type="text"
          placeholder="Enter Name"
          value={name}
        />
        <button onClick={handleClick}>Submit</button>
      </form>
    </div>
  );
}

export default App;
