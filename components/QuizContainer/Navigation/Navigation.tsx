import React from "react";
import { ArrowLeft, ArrowRight } from "lucide-react";

const Navigation = (props: NavigationProps) => {
  
  const { nextQuestion, prevQuestion, currentQuestion, totalQuestions } = props;

  return (
    <div className="flex justify-between">
      <button 
      className={`${currentQuestion === 1 ? "opacity-50 cursor-not-allowed text-(--nav-color)" : "text-(--container-background) bg-(--nav-color)"} border-3 p-[10px_25px] rounded-xl cursor-pointer`}
      onClick={prevQuestion}
      >
        <ArrowLeft width={40} height={40} />
      </button>
      <button 
      className="text-(--container-background) bg-(--nav-color) p-[10px_25px] rounded-xl cursor-pointer"
      onClick={nextQuestion}
      >
        {currentQuestion !== totalQuestions && <ArrowRight width={40} height={40} />}
        {currentQuestion === totalQuestions && <span className="font-bold text-xl">Submit</span>}
      </button>
    </div>
  );
};

export default Navigation;
