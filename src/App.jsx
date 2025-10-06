import React, { useState } from "react";
import Read from "./components/Read";
import Create from "./components/Create";
import "./index.css";

const App = () => {
  const [todos, settodos] = useState([]);

  return (
    <div className=" flex text-white w-screen h-screen bg-gray-800 p-10 ">
      <Create todos={todos} settodos={settodos} />
      <Read todos={todos} settodos={settodos} />
    </div>
  );
};

export default App;
