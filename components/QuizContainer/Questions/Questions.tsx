import React from "react";

const Questions = (props) => {
  const {
    id,
    title,
    options,
    handleAnswer,
    answer, // Current active answer
    correctAnswer,
    showResult,
    userAnswer, // The full object of answers
  } = props;

  // Helper: Get the specific answer user gave for this ID
  const myAnswer = userAnswer[id]; 

  return (
    <div>
      <div className="text-2xl">{title}</div>
      <div className="mt-5 flex flex-col justify-between gap-4">
        
        {/* We map the options to avoid repeating code 4 times */}
        {options.map((option, index) => {
          
          let backgroundColor = "";
          
          if (showResult) {
            // === RESULT LOGIC ===
            if (index === correctAnswer) {
               backgroundColor = "green"; // Always show correct answer green
            } else if (index === myAnswer && myAnswer !== correctAnswer) {
               backgroundColor = "red"; // Only show RED if USER clicked this specific wrong one
            }
          } 
          
          // === INTERACTIVE LOGIC (Blue for selection) ===
          const isSelected = !showResult && answer === index; 
          const baseClasses = `text-xl border-3 inline-block p-4 rounded-xl self-start cursor-pointer border-(--options-color) text-(--options-color) hover:bg-(--options-color) hover:text-white transition-all duration-300`;
          const activeClass = isSelected ? "bg-(--options-color) text-white" : "";

          return (
            <div
              key={index}
              className={`${baseClasses} ${activeClass}`}
              style={{
                // Only apply specific red/green colors if in Result Mode
                backgroundColor: showResult ? backgroundColor : undefined
              }}
              // Disable click if showing result
              onClick={() => !showResult && handleAnswer(index)}
            >
              {option}
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default Questions;