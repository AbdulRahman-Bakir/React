import StartScreen from "./components/StartScreen";
import Quiz from "./components/Quiz";
import { useState } from "react";

function App() {
  let [quizStarted, setQuizStarted] = useState(false);
  if (!quizStarted) {
    return <StartScreen onStart={() => setQuizStarted(true)}/>;
  }
  return (
    <Quiz />
  );
}

export default App;