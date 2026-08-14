export default function SecretRoom({ question, answer, handleAnswer }) {
  return (
    <div className="flex flex-col justify-center items-center pt-10 bg-slate-800 w-[90%]">
      <h1>SecretRoom</h1>
      <p>Message for Secret Room: {question}</p>
      
      <textarea value={answer} onChange={handleAnswer} />
    </div>
  );
}