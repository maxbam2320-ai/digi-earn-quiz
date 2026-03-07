import { forwardRef } from "react";
import { motion } from "framer-motion";
import heroImg from "@/assets/quiz-hero.png";

interface QuizStartProps {
  onStart: () => void;
}

const QuizStart = forwardRef<HTMLDivElement, QuizStartProps>(({ onStart }, ref) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -20 }}
      className="flex flex-col items-center text-center max-w-lg mx-auto px-4"
    >
      <img
        src={heroImg}
        alt="Marketing Digital"
        className="w-64 h-64 object-contain mb-8 rounded-2xl"
      />
      <h1 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight mb-4">
        Descubra Como Começar Sua{" "}
        <span className="bg-clip-text text-transparent quiz-gradient">
          Renda Extra
        </span>{" "}
        na Internet
      </h1>
      <p className="text-muted-foreground text-lg mb-8 max-w-md">
        Responda algumas perguntas rápidas e descubra como começar no marketing
        digital mesmo sendo iniciante.
      </p>
      <button
        onClick={onStart}
        className="quiz-gradient text-primary-foreground font-bold text-lg px-10 py-4 rounded-xl shadow-elevated hover:scale-105 transition-transform duration-200"
      >
        Começar Quiz
      </button>
    </motion.div>
  );
});

QuizStart.displayName = "QuizStart";

export default QuizStart;
