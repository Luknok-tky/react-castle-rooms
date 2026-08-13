import { useState } from "react";
import Castle from "./components/01_Castle";

export default function App() {
  // declear React's state varible
  const [question, setQuestion] = useState("hello");
  const [answer, setAnswer] = useState("hello");

  return (
    <div className="flex flex-col justify-center item-center min-h-screen bg-gray-800 w-full">
      <Castle/>
      {/* Render Chamber here */}
      <Castle/>
    </div>
  );
}