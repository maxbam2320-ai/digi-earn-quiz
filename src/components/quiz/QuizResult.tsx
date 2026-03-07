import { forwardRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle, Rocket, Home, Smartphone, Zap } from "lucide-react";

const benefits = [
  { icon: Rocket, text: "Aprenda mesmo começando do zero" },
  { icon: Zap, text: "Estratégias simples e práticas" },
  { icon: Home, text: "Método que pode ser feito de casa" },
  { icon: Smartphone, text: "Acesso imediato ao conteúdo" },
];

const QuizResult = forwardRef<HTMLDivElement>((_, ref) => {
  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="max-w-lg mx-auto px-4 w-full"
    >
      {/* Result Header */}
      <div className="text-center mb-8">
        <motion.div
          initial={{ scale: 0 }}
          animate={{ scale: 1 }}
          transition={{ type: "spring", delay: 0.2 }}
          className="inline-flex items-center justify-center w-16 h-16 rounded-full quiz-gradient-secondary mb-4"
        >
          <CheckCircle className="w-8 h-8 text-secondary-foreground" />
        </motion.div>
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3">
          Seu Perfil Mostra Que Você Pode Começar no Marketing Digital
        </h2>
        <p className="text-muted-foreground leading-relaxed">
          Com base nas suas respostas, você tem potencial para começar a gerar
          renda extra utilizando estratégias simples de marketing digital. Muitas
          pessoas estão começando do zero e aprendendo a usar redes sociais e
          plataformas digitais para criar novas oportunidades de renda.
        </p>
      </div>

      {/* Offer Card */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3 }}
        className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden"
      >
        <div className="quiz-gradient px-6 py-4">
          <h3 className="text-primary-foreground font-extrabold text-xl">
            🚀 Guia Renda Extra com Marketing Digital
          </h3>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground mb-6">
            Um guia completo que ensina passo a passo como iniciar no marketing
            digital, escolher nichos lucrativos, divulgar produtos como afiliado
            e usar redes sociais para atrair pessoas e gerar renda online.
          </p>

          <div className="flex flex-col gap-3 mb-6">
            {benefits.map((b, i) => (
              <motion.div
                key={b.text}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.4 + i * 0.1 }}
                className="flex items-center gap-3"
              >
                <div className="flex-shrink-0 w-8 h-8 rounded-lg bg-accent flex items-center justify-center">
                  <b.icon className="w-4 h-4 text-accent-foreground" />
                </div>
                <span className="text-foreground font-medium text-sm">
                  {b.text}
                </span>
              </motion.div>
            ))}
          </div>

          {/* Price */}
          <div className="text-center mb-6">
            <span className="text-muted-foreground text-sm">Apenas</span>
            <div className="text-4xl font-extrabold text-foreground">
              R$19<span className="text-2xl">,90</span>
            </div>
          </div>

          {/* CTA */}
          <a
            href="https://pay.kirvano.com/8b98b94d-c922-4712-89d0-b7b909eb3c07"
            target="_blank"
            rel="noopener noreferrer"
            className="block w-full quiz-gradient text-primary-foreground font-bold text-lg text-center px-8 py-4 rounded-xl shadow-elevated hover:scale-[1.02] transition-transform duration-200"
          >
            Quero Começar Minha Renda Extra Agora
          </a>

          <p className="text-center text-muted-foreground text-xs mt-3">
            Acesso imediato após a compra
          </p>
        </div>
      </motion.div>
    </motion.div>
  );
});

QuizResult.displayName = "QuizResult";

export default QuizResult;
