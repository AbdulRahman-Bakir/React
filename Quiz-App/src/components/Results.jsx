import { Trophy, CircleCheck, CircleX } from "lucide-react";
import { questions } from "../data/questions.json";

function Results({ score, answers }) {
  return (
    <main className="bg-amber-50 min-h-screen w-full font-sans py-6 sm:py-10 px-4 sm:px-6">
      <div className="max-w-4xl mx-auto">

        {/* Header */}
        <div className="text-center mb-6 sm:mb-8">
          <div className="inline-flex items-center gap-2 bg-orange-100 px-3 py-1 rounded-full text-sm">
            <Trophy className="w-4 h-4" />
            QUICK FIRE QUIZ
          </div>

          <h1 className="text-3xl sm:text-4xl font-semibold mt-4">
            Quiz Complete!
          </h1>

          <p className="text-gray-500 mt-2 text-sm sm:text-base">
            Here are your results
          </p>
        </div>

        {/* Score card */}
        <div className="bg-white border border-gray-200 rounded-2xl shadow-lg p-6 sm:p-8 text-center mb-6">
          <div className="bg-orange-100 w-14 h-14 sm:w-16 sm:h-16 rounded-full flex items-center justify-center mx-auto mb-4">
            <Trophy className="w-7 h-7 sm:w-8 sm:h-8 text-red-500" />
          </div>

          <p className="text-gray-500">
            Your final score
          </p>

          <p className="text-4xl sm:text-5xl font-bold text-red-600 mt-1">
            {score} / {questions.length}
          </p>
        </div>

        {/* Results */}
        <div className="space-y-4">
          {answers.map((answer, index) => {
            const question = questions.find(
              (question) => question.id === answer.questionId
            );

            const selectedOption = question.options.find(
              (option) => option.id === answer.selectedOptionId
            );

            const correctOption = question.options.find(
              (option) => option.id === question.correctOptionId
            );

            const isCorrect =
              answer.selectedOptionId === question.correctOptionId;

            return (
              <div
                key={answer.questionId}
                className="bg-white border border-gray-200 rounded-2xl shadow-sm p-4 sm:p-6"
              >
                <div className="flex items-start gap-3">
                  {isCorrect ? (
                    <CircleCheck className="w-5 h-5 sm:w-6 sm:h-6 text-green-500 mt-1 shrink-0" />
                  ) : (
                    <CircleX className="w-5 h-5 sm:w-6 sm:h-6 text-red-500 mt-1 shrink-0" />
                  )}

                  <div className="flex-1 min-w-0">
                    <p className="text-sm text-gray-400 mb-1">
                      Question {index + 1}
                    </p>

                    <h2 className="text-base sm:text-lg font-semibold">
                      {question.question}
                    </h2>

                    <div className="mt-4 space-y-2">
                      <p
                        className={`rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base ${
                          isCorrect
                            ? "bg-green-100 text-green-700"
                            : "bg-red-100 text-red-700"
                        }`}
                      >
                        <span className="font-semibold">
                          Your answer:
                        </span>{" "}
                        {selectedOption.text}
                      </p>

                      {!isCorrect && (
                        <p className="bg-green-100 text-green-700 rounded-xl px-3 sm:px-4 py-3 text-sm sm:text-base">
                          <span className="font-semibold">
                            Correct answer:
                          </span>{" "}
                          {correctOption.text}
                        </p>
                      )}
                    </div>

                    <p className="text-gray-500 text-sm mt-4">
                      {question.explanation}
                    </p>
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </main>
  );
}

export default Results;