import { forwardRef } from "react";
import { motion } from "framer-motion";
import { CheckCircle, BookOpen, Compass, Smartphone, Target } from "lucide-react";

interface QuizResultProps {
  name: string;
  profile: { objective: string; difficulty: string; tried: string; barrier: string; level: string };
  onPurchaseClick: () => void;
}

const benefits = [
  { icon: BookOpen, text: "Orientação organizada para entender os primeiros passos" },
  { icon: Compass, text: "Noções para escolher um caminho e um nicho" },
  { icon: Target, text: "Conceitos de divulgação de produtos como afiliado" },
  { icon: Smartphone, text: "Ideias para usar redes sociais na divulgação" },
];

const purchaseUrl = "https://pay.cakto.com.br/wjm7qiu_949147";

const QuizResult = forwardRef<HTMLDivElement, QuizResultProps>(({ name, profile, onPurchaseClick }, ref) => {
  const purchase = (placement: string) => {
    onPurchaseClick();
    window.dispatchEvent(new CustomEvent("quiz_purchase_placement", { detail: { placement } }));
  };

  return (
    <motion.div ref={ref} initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="max-w-lg mx-auto px-4 w-full">
      <div className="text-center mb-7">
        <motion.div initial={{ scale: 0 }} animate={{ scale: 1 }} transition={{ type: "spring", delay: 0.15 }} className="inline-flex items-center justify-center w-16 h-16 rounded-full quiz-gradient-secondary mb-4">
          <CheckCircle className="w-8 h-8 text-secondary-foreground" />
        </motion.div>
        <p className="text-sm font-semibold text-primary mb-2">Resumo concluído</p>
        <h2 className="text-2xl md:text-3xl font-extrabold text-foreground mb-3">Seu perfil: {profile.level}</h2>
        <p className="text-muted-foreground leading-relaxed">Olá, {name}. Seu objetivo é <strong>{profile.objective.toLowerCase()}</strong>. Você contou que sua principal dificuldade é: <strong>{profile.difficulty.toLowerCase()}</strong>.</p>
      </div>

      <section className="rounded-2xl border border-border bg-card p-5 mb-5">
        <h3 className="font-extrabold text-lg mb-3">O que suas respostas mostram</h3>
        <dl className="space-y-3 text-sm">
          <div><dt className="text-muted-foreground">O que você já tentou</dt><dd className="font-semibold text-foreground">{profile.tried}</dd></div>
          <div><dt className="text-muted-foreground">O que está dificultando</dt><dd className="font-semibold text-foreground">{profile.barrier}</dd></div>
        </dl>
        <p className="text-sm text-muted-foreground mt-4">Um guia estruturado pode ajudar a organizar informações e entender os conceitos iniciais. Ele não garante resultados financeiros: os resultados dependem de diversos fatores e da aplicação individual.</p>
      </section>

      <motion.section initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }} transition={{ delay: 0.2 }} className="bg-card rounded-2xl shadow-elevated border border-border overflow-hidden mb-5">
        <div className="quiz-gradient px-6 py-4">
          <p className="text-primary-foreground/90 text-xs font-bold uppercase tracking-wider mb-1">Material digital</p>
          <h3 className="text-primary-foreground font-extrabold text-xl">Marketing Digital do Zero: Guia Prático para Criar Renda Extra Online</h3>
        </div>
        <div className="p-6">
          <p className="text-muted-foreground mb-5">O guia pode ser um próximo passo para conhecer fundamentos do marketing digital e organizar seu aprendizado de acordo com o objetivo que informou.</p>
          <h4 className="font-bold mb-3">O que você vai encontrar</h4>
          <div className="flex flex-col gap-3 mb-6">
            {benefits.map((item) => <div key={item.text} className="flex items-center gap-3"><div className="shrink-0 w-8 h-8 rounded-lg bg-accent flex items-center justify-center"><item.icon className="w-4 h-4 text-accent-foreground" /></div><span className="text-foreground font-medium text-sm">{item.text}</span></div>)}
          </div>
          <div className="rounded-xl bg-muted/60 p-4 mb-5">
            <h4 className="font-bold mb-2">Informações da oferta</h4>
            <ul className="text-sm text-muted-foreground space-y-2">
              <li>• Formato: guia digital [CONFIRMAR FORMATO E ARQUIVOS]</li>
              <li>• Conteúdo detalhado: [PREENCHER COM OS CAPÍTULOS E EXTRAS REAIS]</li>
              <li>• Entrega e acesso: [CONFIRMAR NA PLATAFORMA DE PAGAMENTO]</li>
              <li>• Garantia e condições de reembolso: [PREENCHER CONFORME A POLÍTICA REAL DA OFERTA]</li>
            </ul>
          </div>
          <div className="text-center mb-5">
            <span className="text-muted-foreground text-sm">Preço informado</span>
            <div className="text-4xl font-extrabold text-foreground">R$ 19,90</div>
          </div>
          <a href={purchaseUrl} target="_blank" rel="noopener noreferrer" onClick={() => purchase("primary")} className="block w-full quiz-gradient text-primary-foreground font-bold text-lg text-center px-6 py-4 rounded-xl shadow-elevated hover:scale-[1.01] transition-transform duration-200">
            Conhecer o guia por R$ 19,90
          </a>
          <p className="text-center text-muted-foreground text-xs mt-3">Confira as condições, a entrega e a política de reembolso na página de pagamento.</p>
        </div>
      </motion.section>

      <section className="rounded-2xl border border-border bg-card p-5 mb-5">
        <h3 className="font-extrabold text-lg mb-3">Perguntas frequentes</h3>
        <div className="space-y-4 text-sm">
          <div><h4 className="font-bold">O que está incluído?</h4><p className="text-muted-foreground mt-1">Um guia sobre fundamentos e passos iniciais de marketing digital. Consulte a descrição completa do conteúdo no checkout.</p></div>
          <div><h4 className="font-bold">Preciso ter experiência?</h4><p className="text-muted-foreground mt-1">O material é apresentado como um guia para quem deseja aprender desde o início. Confira os detalhes da oferta antes da compra.</p></div>
          <div><h4 className="font-bold">Como recebo o material?</h4><p className="text-muted-foreground mt-1">A forma e o prazo de entrega devem ser confirmados na página de pagamento da Cakto.</p></div>
          <div><h4 className="font-bold">Existe garantia?</h4><p className="text-muted-foreground mt-1">Consulte as condições de garantia e reembolso exibidas no checkout. Não foi informada uma política específica neste quiz.</p></div>
        </div>
      </section>
      <a href={purchaseUrl} target="_blank" rel="noopener noreferrer" onClick={() => purchase("bottom")} className="block w-full quiz-gradient text-primary-foreground font-bold text-lg text-center px-6 py-4 rounded-xl shadow-elevated">
        Ver oferta e condições de compra
      </a>
      <p className="text-center text-xs text-muted-foreground mt-4">Aprender marketing digital não garante renda ou resultados. Avalie as informações e condições antes de comprar.</p>
    </motion.div>
  );
});

QuizResult.displayName = "QuizResult";

export default QuizResult;
