import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Question } from "./QuizData";

interface QuizQuestionProps {
  question: Question;
  totalQuestions: number;
  onAnswer: (answer: string) => void;
}

const QuizQuestion = forwardRef<HTMLDivElement, QuizQuestionProps>(({ question, totalQuestions, onAnswer }, ref) => {
  const progress = (question.id / totalQuestions) * 100;

  return (
    <motion.div
      ref={ref}
      key={question.id}
      initial={{ opacity: 0, x: 40 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -40 }}
      transition={{ duration: 0.3 }}
      className="max-w-lg mx-auto px-4 w-full"
    >
      <div className="mb-8">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Pergunta {question.id} de {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden">
          <motion.div
            className="h-full quiz-gradient rounded-full"
            initial={{ width: `${((question.id - 1) / totalQuestions) * 100}%` }}
            animate={{ width: `${progress}%` }}
            transition={{ duration: 0.4 }}
          />
        </div>
      </div>

      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 leading-snug">
        {question.question}
      </h2>

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <motion.button
            key={option}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.08 }}
            onClick={() => onAnswer(option)}
            className="w-full text-left px-5 py-4 rounded-xl border-2 border-border bg-card text-card-foreground font-medium hover:border-primary hover:bg-accent transition-colors duration-150"
          >
            {option}
          </motion.button>
        ))}
      </div>
    </motion.div>
  );
});

QuizQuestion.displayName = "QuizQuestion";

export default QuizQuestion;
