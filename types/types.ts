interface QuizContainerProps {
  questions: object;
  showResult?: (prev: boolean) => void;
}

interface QuestionsProps {
  id: number;
  title: string;
  options: string[];
  answer: number;
  correctAnswer: number;
  showResult: boolean;
  userAnswer: number[];
  handleAnswer: (answer: number) => React.MouseEventHandler<HTMLDivElement>;
}

interface NavigationProps {
  nextQuestion: () => void;
  prevQuestion: () => void;
  currentQuestion: number;
  totalQuestions: number;
}

interface ResultContainerProps {
  score: number;
  totalQuestions: number;
  children: React.ReactNode;
}

interface progressBarProps {
  questions: number;
  currentQuestion: number;
}