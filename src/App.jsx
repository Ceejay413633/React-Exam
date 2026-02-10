import React from "react";
import CounterApp from "./Components/CounterApp";
import SimpleFormApp from "./Components/SimpleformApp";
import ToggleApp from "./Components/ToggleApp";
// import ToggleApp from "./Components/ToggleApp";

export default function App() {
  return (
    <div>
      <CounterApp />
      <SimpleFormApp />
      <ToggleApp />
    </div>
  );
}
