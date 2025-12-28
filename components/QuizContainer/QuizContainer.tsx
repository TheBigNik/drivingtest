import React, { useState } from "react";
import Questions from "./Questions/Questions";
import Navigation from "./Navigation/Navigation";
import ProgressBar from "../ProgressBar/ProgressBar";
// import Image from "next/image"; // Not using Next Image based on your code use of <img>

const QuizContainer = (props) => {
  const {
    questions,
    userAnswers,
    setUserAnswers,
    onFinish,
    isResultMode, // New prop to control view
  } = props;

  const [questionIndex, setQuestionIndex] = useState(1);

  const currentQuestion = questions[questionIndex - 1];

  // Safe check for answers (default to undefined)
  const currentAnswer = userAnswers[currentQuestion.id];

  const handleNextQuestion = () => {
    if (questionIndex === questions.length) {
      if (!isResultMode) {
        onFinish(); // Calculate score and switch screen
      }
      return;
    }
    setQuestionIndex((prev) => prev + 1);
  };

  const handlePrevQuestion = () => {
    if (questionIndex === 1) {
      return;
    }
    setQuestionIndex((prev) => prev - 1);
  };

  const handleAnswer = (selectedOptionIndex) => {
    if (!isResultMode) {
      setUserAnswers({
        ...userAnswers,
        [currentQuestion.id]: selectedOptionIndex,
      });
    }
  };

  return (
    <div>
      <div className="absolute top-0 left-0 right-0">
        <ProgressBar questions={questions} currentQuestion={questionIndex}/>
      </div>
      <div className="bg-(--container-background) shadow-md p-10 w-[95%] mx-auto rounded-xl mt-10">
        <div className="flex justify-between mb-10">
          <h1 className="self-end text-2xl font-bold">
            Question {questionIndex} out of {questions.length}
          </h1>
          <div className="self-start">time</div>
        </div>

        <div className="flex justify-between mb-10 gap-4">
          <div className="flex-1">
            <Questions
              id={currentQuestion.id}
              title={currentQuestion.title}
              options={currentQuestion.options}
              handleAnswer={handleAnswer}
              answer={currentAnswer}
              // FIX: JSON uses 'correct_answer', not 'answer'
              correctAnswer={currentQuestion.correct_answer}
              showResult={isResultMode}
              userAnswer={userAnswers}
            />
          </div>

          <div className="flex-1">
            {currentQuestion.type === "photo" && currentQuestion.media && (
              <div className="rounded-2xl overflow-hidden">
                <img
                  key={currentQuestion.id}
                  src={currentQuestion.media}
                  alt="Question media"
                  className="w-full h-auto object-cover"
                />
              </div>
            )}

            {currentQuestion.type === "video" && currentQuestion.media && (
              <div className="rounded-2xl overflow-hidden">
                <video
                  key={currentQuestion.id}
                  src={currentQuestion.media}
                  controls
                  className="w-full h-auto"
                />
              </div>
            )}
          </div>
        </div>

        <Navigation
          nextQuestion={handleNextQuestion}
          prevQuestion={handlePrevQuestion}
          currentQuestion={questionIndex}
          totalQuestions={questions.length}
        />
      </div>
    </div>
  );
};

export default QuizContainer;
