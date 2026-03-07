import { useState } from "react";
import { AnimatePresence } from "framer-motion";
import QuizStart from "@/components/quiz/QuizStart";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizResult from "@/components/quiz/QuizResult";
import { questions } from "@/components/quiz/QuizData";

type Stage = "start" | "quiz" | "result";

const Index = () => {
  const [stage, setStage] = useState<Stage>("start");
  const [currentQ, setCurrentQ] = useState(0);

  const handleStart = () => {
    setStage("quiz");
    setCurrentQ(0);
  };

  const handleAnswer = () => {
    if (currentQ < questions.length - 1) {
      setCurrentQ((prev) => prev + 1);
    } else {
      setStage("result");
    }
  };

  return (
    <div className="min-h-screen bg-background flex items-center justify-center py-12">
      <AnimatePresence mode="wait">
        {stage === "start" && <QuizStart key="start" onStart={handleStart} />}
        {stage === "quiz" && (
          <QuizQuestion
            key={`q-${currentQ}`}
            question={questions[currentQ]}
            totalQuestions={questions.length}
            onAnswer={handleAnswer}
          />
        )}
        {stage === "result" && <QuizResult key="result" />}
      </AnimatePresence>
    </div>
  );
};

export default Index;
