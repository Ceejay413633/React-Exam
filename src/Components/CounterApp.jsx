import { useState } from "react";
import Counter from "./CounterApp"


export default function CounterApp() {
  const [count, setCount] = useState(0);

  function increment() {
    if (count < 50) {
      setCount(count + 1);
    }
  }
  function decrement() {
    if (count > 0) {
      setCount(count - 1);
    }
  }
  const reset = () => {
    setCount(0);
  }

  return (
    <div>
        <h1>Counter App</h1>
        <p>{count}</p>
        <button className="increment" onClick={increment}>+</button>
         <button className="reset" onClick={reset}>Reset</button>
        <button className="decrement" onClick={decrement}>-</button>
        </div>
     
  );
}
