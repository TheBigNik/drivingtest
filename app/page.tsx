"use client";
import { useState } from "react";
import QuizContainer from "@/components/QuizContainer/QuizContainer";
import ResultContainer from "@/components/ResultContainer/ResultContainer";
import data from "@/data/questions.json";
import ProgressBar from "@/components/ProgressBar/ProgressBar";

export default function Home() {
  const [showResult, setShowResult] = useState(false);
  const [userAnswers, setUserAnswers] = useState({}); // Moved state here
  const [score, setScore] = useState(0);
  const questions = data;

  // Calculate score when quiz ends
  const handleFinish = () => {
    let newScore = 0;
    questions.forEach((q) => {
      // Check if user answer matches correct answer
      if (userAnswers[q.id] === q.correct_answer) {
        newScore += 1;
      }
    });
    setScore(newScore);
    setShowResult(true);
  };

  return (
    <div className="mt-10">

      <div className="text-2xl text-center w-80 mx-auto bg-blue-100 py-5 px-10 rounded-xl shadow-md border border-blue-300">
        Driving Test
      </div>
      
      {!showResult && (
          <QuizContainer
            questions={questions}
            // Pass state and setters down
            userAnswers={userAnswers}
            setUserAnswers={setUserAnswers}
            onFinish={handleFinish} // Call this when quiz ends
            isResultMode={false} // Tell component we are PLAYING
          />
      )}

      {showResult && (
        <ResultContainer score={score} totalQuestions={questions.length}>
          {/* Reuse container for Review Mode */}
          <QuizContainer
            questions={questions}
            userAnswers={userAnswers}
            isResultMode={true} // Tell component we are REVIEWING
          />
        </ResultContainer>
      )}
    </div>
  );
}