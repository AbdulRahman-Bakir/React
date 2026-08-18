import { Trophy, CircleCheck, CircleX, Timer } from "lucide-react";

function StartScreen({ onStart }) {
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

      {/* Main card */}
      <div className="mt-6 flex flex-col items-center gap-3 bg-white border border-gray-200 p-6 sm:p-8 md:p-12 rounded-2xl shadow-md w-full max-w-170">
        
        {/* Trophy */}
        <div className="bg-red-100 p-4 rounded-2xl">
          <Trophy className="w-10 h-10 text-red-400" />
        </div>

        {/* Card title */}
        <p className="text-2xl sm:text-3xl text-center font-semibold tracking-wide">
          Ready to test your knowledge?
        </p>

        {/* Description */}
        <p className="text-gray-400 text-base sm:text-lg text-center max-w-xl tracking-tight">
          You have one minute per question. Each correct answer earns a point.
          Run out of time and a point is deducted.
        </p>

        {/* Rules */}
        <div className="flex flex-col gap-2 mt-4">
          <p className="text-gray-400 flex items-center gap-2 text-sm sm:text-base">
            <CircleCheck className="w-4 h-4 text-green-400 shrink-0" />
            Correct answers turn green
          </p>

          <p className="text-gray-400 flex items-center gap-2 text-sm sm:text-base">
            <CircleX className="w-4 h-4 text-red-400 shrink-0" />
            Incorrect answers turn red
          </p>

          <p className="text-gray-400 flex items-center gap-2 text-sm sm:text-base">
            <Timer className="w-5 h-5 text-red-400 shrink-0" />
            Watch the timer — it costs a point if it hits zero
          </p>
        </div>

        {/* Start button */}
        <button
          onClick={onStart}
          className="bg-red-600 text-base sm:text-lg font-semibold text-white px-8 py-3 rounded-xl hover:bg-orange-500 transition mt-3 cursor-pointer w-full sm:w-auto"
        >
          Start Quiz
        </button>
      </div>
    </main>
  );
}

export default StartScreen;