import { forwardRef } from "react";
import { motion } from "framer-motion";
import { Clock3, ListChecks } from "lucide-react";
import heroImg from "@/assets/quiz-hero.png";

interface QuizStartProps {
  onStart: () => void;
}

const QuizStart = forwardRef<HTMLDivElement, QuizStartProps>(({ onStart }, ref) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 18 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -18 }}
      className="flex flex-col items-center text-center max-w-lg mx-auto px-4"
    >
      <img src={heroImg} alt="Ilustração sobre marketing digital" loading="eager" className="w-48 h-48 sm:w-56 sm:h-56 object-contain mb-6 rounded-2xl" />
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-primary mb-3">Quiz de orientação</p>
      <h1 className="text-3xl md:text-4xl font-extrabold text-foreground leading-tight mb-4">
        Descubra seu próximo passo para aprender <span className="quiz-gradient-text">marketing digital</span>
      </h1>
      <p className="text-muted-foreground text-base sm:text-lg mb-6 max-w-md">
        Responda a algumas perguntas e receba um resumo do seu objetivo, das suas dificuldades e de como organizar seu aprendizado.
      </p>
      <div className="flex items-center justify-center gap-5 text-sm text-muted-foreground mb-7">
        <span className="inline-flex items-center gap-2"><Clock3 className="w-4 h-4" /> Cerca de 2 minutos</span>
        <span className="inline-flex items-center gap-2"><ListChecks className="w-4 h-4" /> 6 perguntas</span>
      </div>
      <button onClick={onStart} className="w-full sm:w-auto quiz-gradient text-primary-foreground font-bold text-lg px-12 py-4 rounded-xl shadow-elevated hover:scale-[1.02] transition-transform duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2">
        Começar
      </button>
      <p className="text-xs text-muted-foreground mt-4">Responda no seu ritmo. Não há respostas certas ou erradas.</p>
    </motion.div>
  );
});

QuizStart.displayName = "QuizStart";

export default QuizStart;
