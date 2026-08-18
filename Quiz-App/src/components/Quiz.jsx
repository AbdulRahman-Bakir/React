import { Trophy } from "lucide-react";
import { questions } from "../data/questions.json";
import { useState } from "react";
import Results from "./Results";

function Quiz() {
  const [currentQuestionIndex, setCurrentQuestionIndex] = useState(0);
  const [selectedAnswer, setSelectedAnswer] = useState(null);
  const [quizFinished, setQuizFinished] = useState(false);
  const [score, setScore] = useState(0);
  const [answers, setAnswers] = useState([]);

  const currentQuestion = questions[currentQuestionIndex];

  if (quizFinished) {
    return <Results score={score} answers={answers} />;
  }

  return (
    <main className="bg-amber-50 min-h-screen w-full flex flex-col items-center justify-center font-sans px-4 py-8">
      
      {/* Badge */}
      <div className="bg-orange-100 p-1 px-3 rounded-full">
        <p className="flex items-center gap-2 text-[14px]">
          <Trophy className="w-4 h-4" />
          QUICK FIRE QUIZ
        </p>
      </div>

      {/* Page title */}
      <h1 className="text-3xl sm:text-4xl md:text-5xl text-center mb-2 font-semibold mt-3">
        General Knowledge Questions
      </h1>

      <p className="text-gray-400 text-base sm:text-lg text-center">
        10 questions · 60s/question
      </p>

      {/* Quiz card */}
      <div className="mt-6 flex flex-col items-center gap-3 bg-white border border-gray-200 p-6 sm:p-8 md:p-10 rounded-2xl shadow-lg w-full max-w-170">
        
        {/* Question */}
        <p className="text-2xl sm:text-3xl text-center font-semibold tracking-wide mb-2">
          {currentQuestion.question}
        </p>

        {/* Score */}
        <p className="text-gray-500">
          Score: {score}
        </p>

        {/* Answers */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 w-full text-base sm:text-xl">
          {currentQuestion.options.map((option, index) => {
            const isSelected = selectedAnswer === option.id;

            const isCorrectOption =
              option.id === currentQuestion.correctOptionId;

            return (
              <button
                disabled={selectedAnswer !== null}
                onClick={() => {
                  setSelectedAnswer(option.id);

                  setAnswers((previousAnswers) => [
                    ...previousAnswers,
                    {
                      questionId: currentQuestion.id,
                      selectedOptionId: option.id,
                    },
                  ]);

                  if (option.id === currentQuestion.correctOptionId) {
                    setScore((previousScore) => previousScore + 1);
                  }
                }}
                key={option.id}
                className={`p-3 sm:p-4 rounded-2xl border cursor-pointer transition ${
                  selectedAnswer === null
                    ? "bg-orange-100 hover:bg-orange-200"
                    : isCorrectOption
                      ? "bg-green-300"
                      : isSelected
                        ? "bg-red-300"
                        : "bg-orange-100"
                }`}
              >
                {String.fromCharCode(65 + index)} - {option.text}
              </button>
            );
          })}
        </div>

        {/* Next */}
        {selectedAnswer !== null && (
          <button
            onClick={() => {
              if (currentQuestionIndex === questions.length - 1) {
                setQuizFinished(true);
              } else {
                setCurrentQuestionIndex(currentQuestionIndex + 1);
                setSelectedAnswer(null);
              }
            }}
            className="bg-red-600 text-base sm:text-lg font-semibold text-white px-8 py-3 rounded-xl hover:bg-orange-500 transition mt-3 cursor-pointer w-full"
          >
            Next Question
          </button>
        )}
      </div>
    </main>
  );
}

export default Quiz;