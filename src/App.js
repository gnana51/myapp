import React, { useState } from "react";

function App() {
  const [count, setCount] = useState(0);

  return (
    <div style={{ textAlign: "center", marginTop: "100px" }}>
      <h1>Simple Counter App</h1>
      <h2>{count}</h2>
      <button onClick={() => setCount(count + 1)} style={{ marginRight: "10px" }}>
        Increase
      </button>
      <button onClick={() => setCount(count - 1)}>
        Decrease
      </button>
    </div>
  );
}

export default App;
