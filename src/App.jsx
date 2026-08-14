import { useState } from "react";
import Castle from "./components/01_Castle";

export default function App() {
  // declear React's state varible
  const [question, setQuestion] = useState("");

  const [answer, setAnswer] = useState("");

  const handleQuestion = (e) => {
    console.log(e)
    setQuestion(e.target.value)
  };

  const handleAnswer = (e) => {
    console.log(e)
    setAnswer(e.target.value)
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen bg-gray-800 text-white w-full py-10 gap-y-4">
<p className="text-purple-300">
        Message for Secret Room:{" "}
        <span className=" text-yellow-300">
          {question ? `✅ ${question}`: "⌛️ Waiting for a message..."}
        </span>
      </p>
      
      <textarea value={question} 
      onChange={handleQuestion}
      className="bg-white text-black rounded px-2 py-1"
      placeholder="Type your message here..."
      />
      {/* Render Chamber here */}
      <Castle question={question} answer={answer} handleAnswer={handleAnswer} />
    </div>
  );
}