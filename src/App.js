import { useState } from "react";

function App() {
  let [counter, setCount] = useState(0);
  return (
    <div className="App">
      <button
        onClick={() => {
          console.log(counter);
          if (counter - 1 >= 0) {
            setCount(counter - 1);
          }
        }}
      >
        -
      </button>
      {counter}
      <button
        onClick={() => {
          console.log(counter);
          setCount(counter + 1);
        }}
      >
        +
      </button>
    </div>
  );
}

export default App;
