import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import QuizStart from "@/components/quiz/QuizStart";
import QuizQuestion from "@/components/quiz/QuizQuestion";
import QuizResult from "@/components/quiz/QuizResult";
import { questions } from "@/components/quiz/QuizData";

type Stage = "start" | "quiz" | "lead" | "analysis" | "result";
type Answers = Record<number, string>;
type Lead = { name: string; contact: string };

const track = (event: string, data: Record<string, unknown> = {}) => {
  const browser = window as Window & { dataLayer?: Array<Record<string, unknown>> };
  browser.dataLayer?.push({ event, ...data, page: "digi-earn-quiz" });
};

const Index = () => {
  const [stage, setStage] = useState<Stage>("start");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<Answers>({});
  const [lead, setLead] = useState<Lead>({ name: "", contact: "" });
  const [consent, setConsent] = useState(false);
  const [leadError, setLeadError] = useState("");
  const [sendingLead, setSendingLead] = useState(false);
  const leadEndpoint = import.meta.env.VITE_LEAD_WEBHOOK_URL as string | undefined;

  const profile = useMemo(() => {
    const objective = answers[1] || "Conhecer possibilidades no marketing digital";
    const experience = answers[2] || "";
    const difficulty = answers[3] || "Entender por onde começar";
    const tried = answers[4] || "";
    const barrier = answers[5] || "";
    const level = /Nunca|não conheço|iniciante/i.test(experience)
      ? "Começando do zero"
      : /Já tentei|um pouco|básico/i.test(experience)
        ? "Em fase de aprendizado"
        : "Buscando organizar os próximos passos";
    return { objective, difficulty, tried, barrier, level };
  }, [answers]);

  useEffect(() => {
    if (stage !== "quiz") return;
    const handleExit = () => track("quiz_abandon", { question_id: questions[currentQ]?.id });
    window.addEventListener("pagehide", handleExit);
    return () => window.removeEventListener("pagehide", handleExit);
  }, [stage, currentQ]);

  useEffect(() => {
    if (stage !== "analysis") return;
    const timer = window.setTimeout(() => setStage("result"), 1300);
    return () => window.clearTimeout(timer);
  }, [stage]);

  const handleStart = () => {
    setAnswers({});
    setCurrentQ(0);
    track("quiz_start");
    setStage("quiz");
  };

  const handleAnswer = (answer: string) => {
    const questionId = questions[currentQ].id;
    setAnswers((previous) => ({ ...previous, [questionId]: answer }));
    track("quiz_answer", { question_id: questionId, answer });
    if (currentQ < questions.length - 1) {
      setCurrentQ((previous) => previous + 1);
    } else {
      setStage("lead");
    }
  };

  const handleBack = () => {
    if (currentQ === 0) {
      setStage("start");
      return;
    }
    setCurrentQ((previous) => previous - 1);
  };

  const handleLeadSubmit = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setLeadError("");
    if (!consent) {
      setLeadError("Para continuar, confirme que leu o aviso de privacidade.");
      return;
    }
    if (!leadEndpoint) {
      setLeadError("O formulário ainda precisa ser conectado a uma ferramenta de recebimento de leads. Configure VITE_LEAD_WEBHOOK_URL antes de publicar.");
      return;
    }
    setSendingLead(true);
    try {
      const response = await fetch(leadEndpoint, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: lead.name.trim(),
          contact: lead.contact.trim(),
          answers,
          consent: true,
          consent_text_version: "2026-12-29",
          source: "digi-earn-quiz",
        }),
      });
      if (!response.ok) throw new Error("Não foi possível enviar seus dados.");
      track("quiz_lead", { contact_type: lead.contact.includes("@") ? "email" : "whatsapp" });
      setStage("analysis");
    } catch {
      setLeadError("Não foi possível enviar agora. Confira sua conexão e tente novamente.");
    } finally {
      setSendingLead(false);
    }
  };

  return (
    <main className="min-h-screen bg-background flex items-center justify-center py-8 sm:py-12">
      <AnimatePresence mode="wait">
        {stage === "start" && <QuizStart key="start" onStart={handleStart} />}
        {stage === "quiz" && (
          <QuizQuestion
            key={currentQ}
            question={questions[currentQ]}
            totalQuestions={questions.length}
            currentIndex={currentQ}
            selectedAnswer={answers[questions[currentQ].id]}
            onAnswer={handleAnswer}
            onBack={handleBack}
          />
        )}
        {stage === "lead" && (
          <motion.section
            key="lead"
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="w-full max-w-lg px-4"
          >
            <div className="mb-6 text-sm text-muted-foreground">Última etapa · Seus dados</div>
            <div className="h-2 rounded-full bg-muted mb-8 overflow-hidden"><div className="h-full quiz-gradient w-full" /></div>
            <h2 className="text-2xl font-extrabold mb-2">Seu resultado está quase pronto, {lead.name || "vamos lá"}.</h2>
            <p className="text-muted-foreground mb-6">Informe como prefere receber seu resultado e leia o aviso de privacidade.</p>
            <form onSubmit={handleLeadSubmit} className="space-y-4">
              <label className="block text-sm font-semibold">Seu nome
                <input required maxLength={80} autoComplete="name" value={lead.name} onChange={(e) => setLead({ ...lead, name: e.target.value })} className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring" placeholder="Como podemos chamar você?" />
              </label>
              <label className="block text-sm font-semibold">WhatsApp ou e-mail
                <input required maxLength={120} autoComplete="email" value={lead.contact} onChange={(e) => setLead({ ...lead, contact: e.target.value })} className="mt-2 w-full rounded-xl border border-border bg-card px-4 py-3 text-foreground outline-none focus:ring-2 focus:ring-ring" placeholder="Seu contato" />
              </label>
              <label className="flex gap-3 items-start text-sm text-muted-foreground">
                <input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-1 h-4 w-4 accent-primary" />
                <span>Autorizo o uso dos dados informados para receber meu resultado e contato relacionado a este quiz. Li o <a href="/privacidade" target="_blank" rel="noreferrer" className="underline text-foreground">aviso de privacidade</a>. [PREENCHER E PUBLICAR A POLÍTICA DE PRIVACIDADE COM RESPONSÁVEL, FINALIDADE, RETENÇÃO E CANAL DE DIREITOS LGPD.]</span>
              </label>
              {leadError && <p role="alert" className="text-sm text-destructive">{leadError}</p>}
              <button type="submit" disabled={sendingLead || !leadEndpoint} className="w-full quiz-gradient text-primary-foreground font-bold px-6 py-4 rounded-xl shadow-elevated disabled:opacity-50 disabled:cursor-not-allowed">
                {sendingLead ? "Enviando..." : "Ver meu resultado"}
              </button>
              {!leadEndpoint && <p className="text-xs text-muted-foreground">Configuração pendente: conecte um endpoint seguro para que os contatos sejam recebidos. O botão ficará disponível após essa configuração.</p>}
            </form>
            <button onClick={() => setStage("quiz")} className="mt-5 text-sm font-semibold text-muted-foreground hover:text-foreground">Voltar às respostas</button>
          </motion.section>
        )}
        {stage === "analysis" && (
          <motion.section key="analysis" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-lg px-6 text-center">
            <motion.div animate={{ rotate: 360 }} transition={{ repeat: Infinity, duration: 2, ease: "linear" }} className="mx-auto mb-6 h-12 w-12 rounded-full border-4 border-muted border-t-primary" />
            <h2 className="text-2xl font-extrabold mb-2">Organizando suas respostas...</h2>
            <p className="text-muted-foreground">Estamos preparando um resumo do seu momento e dos próximos passos.</p>
          </motion.section>
        )}
        {stage === "result" && <QuizResult key="result" name={lead.name} profile={profile} onPurchaseClick={() => track("quiz_purchase_click", { placement: "result" })} />}
      </AnimatePresence>
    </main>
  );
};

export default Index;
