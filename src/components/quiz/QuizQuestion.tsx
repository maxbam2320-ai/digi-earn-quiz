import { forwardRef } from "react";
import { motion } from "framer-motion";
import { ArrowLeft } from "lucide-react";
import { Question } from "./QuizData";

interface QuizQuestionProps {
  question: Question;
  totalQuestions: number;
  currentIndex: number;
  selectedAnswer?: string;
  onAnswer: (answer: string) => void;
  onBack: () => void;
}

const QuizQuestion = forwardRef<HTMLDivElement, QuizQuestionProps>(({ question, totalQuestions, currentIndex, selectedAnswer, onAnswer, onBack }, ref) => {
  const progress = ((currentIndex + 1) / totalQuestions) * 100;

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, x: 28 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -28 }}
      transition={{ duration: 0.22 }}
      className="max-w-lg mx-auto px-4 w-full"
    >
      <div className="mb-7">
        <div className="flex justify-between text-sm text-muted-foreground mb-2">
          <span>Pergunta {currentIndex + 1} de {totalQuestions}</span>
          <span>{Math.round(progress)}%</span>
        </div>
        <div className="h-2 bg-muted rounded-full overflow-hidden" aria-label={`Progresso: ${Math.round(progress)}%`}>
          <motion.div className="h-full quiz-gradient rounded-full" initial={{ width: 0 }} animate={{ width: `${progress}%` }} transition={{ duration: 0.35 }} />
        </div>
      </div>

      <p className="text-sm font-semibold text-primary mb-2">{question.helper}</p>
      <h2 className="text-xl md:text-2xl font-bold text-foreground mb-6 leading-snug">{question.question}</h2>
      {currentIndex === 2 && <p className="text-sm text-muted-foreground mb-4">Obrigado por continuar. Agora vamos olhar para os desafios do dia a dia.</p>}
      {currentIndex === 4 && <p className="text-sm text-muted-foreground mb-4">Falta pouco: suas respostas ajudam a deixar o resumo mais relevante.</p>}

      <div className="flex flex-col gap-3">
        {question.options.map((option, i) => (
          <motion.button
            key={option}
            type="button"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: i * 0.045 }}
            onClick={() => onAnswer(option)}
            aria-pressed={selectedAnswer === option}
            className={`w-full text-left px-5 py-4 rounded-xl border-2 bg-card text-card-foreground font-medium transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring ${selectedAnswer === option ? "border-primary bg-accent" : "border-border hover:border-primary hover:bg-accent"}`}
          >
            <span className="flex items-center justify-between gap-3">
              {option}
              <span className={`h-4 w-4 shrink-0 rounded-full border ${selectedAnswer === option ? "border-primary bg-primary ring-2 ring-primary/20" : "border-muted-foreground/40"}`} />
            </span>
          </motion.button>
        ))}
      </div>
      <button type="button" onClick={onBack} className="mt-7 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground">
        <ArrowLeft className="h-4 w-4" /> Voltar
      </button>
    </motion.div>
  );
});

QuizQuestion.displayName = "QuizQuestion";

export default QuizQuestion;
