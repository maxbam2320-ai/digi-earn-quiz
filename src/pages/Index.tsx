import { useEffect, useMemo, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowLeft, ArrowRight, CheckCircle2, Clock3, ShieldCheck, Sparkles } from "lucide-react";

type Stage = "start" | "quiz" | "lead" | "analysis" | "result";
type AnswerMap = Record<string, string>;

const questions = [
  { id: "goal", title: "O que você mais gostaria de conquistar com o marketing digital?", options: ["Ter uma renda extra", "Aprender uma habilidade nova", "Trabalhar com mais flexibilidade", "Conhecer formas de divulgar produtos"] },
  { id: "difficulty", title: "Qual é sua maior dificuldade neste momento?", options: ["Não sei por onde começar", "Tenho dificuldade para escolher um nicho", "Não sei como divulgar produtos", "Tenho dificuldade para criar conteúdo"] },
  { id: "tried", title: "O que você já tentou para aprender ou trabalhar pela internet?", options: ["Ainda não tentei", "Pesquisei vídeos e conteúdos gratuitos", "Já divulguei produtos ou serviços", "Já fiz algum curso ou treinamento"] },
  { id: "blocker", title: "O que mais impede você de dar o próximo passo?", options: ["Falta de orientação organizada", "Medo de cometer erros", "Pouco tempo disponível", "Não sei quais ferramentas usar"] },
  { id: "time", title: "Quanto tempo você consegue reservar para estudar?", options: ["Alguns minutos por dia", "Cerca de 30 minutos", "Cerca de 1 hora", "Mais de 1 hora"] },
  { id: "format", title: "Como prefere aprender?", options: ["Passo a passo escrito", "Exemplos práticos", "Uma combinação dos dois", "Ainda não sei"] },
] as const;

const checkoutUrl = "https://pay.cakto.com.br/wjm7qiu_949147";
const productName = "Guia Renda Extra com Marketing Digital";

function track(event: string, details: Record<string, unknown> = {}) {
  try {
    const key = "digiEarnQuizEvents";
    const events = JSON.parse(localStorage.getItem(key) || "[]") as Array<Record<string, unknown>>;
    events.push({ event, details, at: new Date().toISOString() });
    localStorage.setItem(key, JSON.stringify(events.slice(-300)));
  } catch {
    // Analytics is best-effort and never blocks the quiz.
  }
}

const Index = () => {
  const [stage, setStage] = useState<Stage>("start");
  const [currentQ, setCurrentQ] = useState(0);
  const [answers, setAnswers] = useState<AnswerMap>({});
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [consent, setConsent] = useState(false);
  const [sending, setSending] = useState(false);
  const [leadNotice, setLeadNotice] = useState("");
  const [faqOpen, setFaqOpen] = useState<number | null>(0);

  useEffect(() => {
    if (stage === "quiz") {
      track("question_view", { question: questions[currentQ]?.id });
    }
  }, [stage, currentQ]);

  useEffect(() => {
    const onExit = () => {
      if (stage === "quiz") track("quiz_abandon", { question: questions[currentQ]?.id });
    };
    window.addEventListener("beforeunload", onExit);
    return () => window.removeEventListener("beforeunload", onExit);
  }, [stage, currentQ]);

  const progress = ((currentQ + 1) / questions.length) * 100;
  const profile = useMemo(() => {
    if (answers.difficulty === "Não sei como divulgar produtos") return "Perfil de divulgação";
    if (answers.difficulty === "Tenho dificuldade para criar conteúdo") return "Perfil criativo em desenvolvimento";
    if (answers.tried === "Já divulguei produtos ou serviços" || answers.tried === "Já fiz algum curso ou treinamento") return "Perfil em fase de prática";
    return "Perfil iniciante";
  }, [answers]);

  const start = () => {
    track("quiz_start");
    setStage("quiz");
    setCurrentQ(0);
  };

  const choose = (answer: string) => {
    const questionId = questions[currentQ].id;
    const nextAnswers = { ...answers, [questionId]: answer };
    setAnswers(nextAnswers);
    track("question_answer", { question: questionId, answer });
    window.setTimeout(() => {
      if (currentQ < questions.length - 1) setCurrentQ((value) => value + 1);
      else setStage("lead");
    }, 180);
  };

  const submitLead = async (event: React.FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    if (!consent) return;
    setSending(true);
    const endpoint = import.meta.env.VITE_LEADS_ENDPOINT as string | undefined;
    if (endpoint) {
      try {
        const response = await fetch(endpoint, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ name, contact, consent, answers, source: "digi-earn-quiz" }),
        });
        if (!response.ok) throw new Error("Falha ao enviar");
        track("lead_submitted");
        setLeadNotice("Contato enviado com sucesso.");
      } catch {
        setLeadNotice("Não foi possível enviar seus dados. Você pode ver seu resultado, mas o contato não foi registrado.");
      }
    } else {
      track("lead_form_completed_without_endpoint");
      setLeadNotice("O formulário foi preenchido, mas o recebimento de contatos ainda não está conectado. Seus dados não foram enviados nem armazenados.");
    }
    setSending(false);
    setStage("analysis");
    window.setTimeout(() => setStage("result"), 1100);
  };

  const buy = () => {
    track("purchase_click", { product: productName, price: "19.90" });
    window.open(checkoutUrl, "_blank", "noopener,noreferrer");
  };

  return (
    <main className="min-h-screen bg-background px-4 py-8 sm:py-12 flex items-center justify-center">
      <AnimatePresence mode="wait">
        {stage === "start" && (
          <motion.section key="start" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -12 }} className="w-full max-w-xl text-center">
            <div className="mx-auto mb-6 flex h-16 w-16 items-center justify-center rounded-2xl quiz-gradient shadow-elevated"><Sparkles className="h-8 w-8 text-primary-foreground" /></div>
            <p className="mb-3 text-sm font-bold uppercase tracking-[.18em] text-primary">Seu próximo passo começa aqui</p>
            <h1 className="mb-4 text-3xl font-extrabold leading-tight text-foreground sm:text-5xl">Descubra como dar os primeiros passos no <span className="quiz-gradient-text">marketing digital</span></h1>
            <p className="mx-auto mb-6 max-w-lg text-base leading-relaxed text-muted-foreground sm:text-lg">Responda a algumas perguntas e veja quais aprendizados podem ajudar você a começar com mais clareza.</p>
            <div className="mb-8 flex items-center justify-center gap-2 text-sm text-muted-foreground"><Clock3 className="h-4 w-4" /> Cerca de 2 minutos · 6 perguntas</div>
            <button onClick={start} className="quiz-gradient rounded-xl px-10 py-4 text-lg font-bold text-primary-foreground shadow-elevated transition-transform hover:scale-[1.02]">Começar <ArrowRight className="ml-2 inline h-5 w-5" /></button>
            <p className="mt-5 text-xs text-muted-foreground">Conteúdo educativo. Resultados financeiros não são garantidos.</p>
          </motion.section>
        )}

        {stage === "quiz" && (
          <motion.section key={`q-${currentQ}`} initial={{ opacity: 0, x: 24 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -24 }} className="w-full max-w-xl">
            <div className="mb-8">
              <div className="mb-2 flex justify-between text-sm text-muted-foreground"><span>Pergunta {currentQ + 1} de {questions.length}</span><span>{Math.round(progress)}%</span></div>
              <div className="h-2 overflow-hidden rounded-full bg-muted"><motion.div className="h-full quiz-gradient" animate={{ width: `${progress}%` }} transition={{ duration: .3 }} /></div>
            </div>
            {currentQ === 2 && <p className="mb-3 text-sm font-semibold text-secondary">Ótimo! Agora vamos entender sua experiência até aqui.</p>}
            {currentQ === 4 && <p className="mb-3 text-sm font-semibold text-secondary">Falta pouco. Vamos pensar em uma forma de aprendizado que combine com sua rotina.</p>}
            <h2 className="mb-6 text-2xl font-extrabold leading-snug text-foreground sm:text-3xl">{questions[currentQ].title}</h2>
            <div className="flex flex-col gap-3">
              {questions[currentQ].options.map((option) => (
                <button key={option} onClick={() => choose(option)} className={`w-full rounded-xl border-2 px-5 py-4 text-left font-medium transition-colors hover:border-primary hover:bg-accent ${answers[questions[currentQ].id] === option ? "border-primary bg-accent" : "border-border bg-card"}`}>{option}</button>
              ))}
            </div>
            <button onClick={() => setCurrentQ((value) => Math.max(0, value - 1))} disabled={currentQ === 0} className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-muted-foreground hover:text-foreground disabled:opacity-30"><ArrowLeft className="h-4 w-4" /> Voltar</button>
          </motion.section>
        )}

        {stage === "lead" && (
          <motion.section key="lead" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-lg rounded-2xl border border-border bg-card p-6 shadow-card sm:p-8">
            <div className="mb-4 flex h-12 w-12 items-center justify-center rounded-xl bg-accent"><ShieldCheck className="h-6 w-6 text-accent-foreground" /></div>
            <h2 className="mb-2 text-2xl font-extrabold text-foreground">Seu resultado está quase pronto</h2>
            <p className="mb-6 text-sm leading-relaxed text-muted-foreground">Informe como prefere ser identificado e um contato para receber informações relacionadas ao seu resultado. O envio só acontece se o serviço de recebimento estiver configurado.</p>
            <form onSubmit={submitLead} className="space-y-4">
              <label className="block text-sm font-semibold text-foreground">Seu nome<input required value={name} onChange={(e) => setName(e.target.value)} autoComplete="name" className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-ring" placeholder="Como podemos chamar você?" /></label>
              <label className="block text-sm font-semibold text-foreground">E-mail ou WhatsApp<input required value={contact} onChange={(e) => setContact(e.target.value)} autoComplete="email" className="mt-2 w-full rounded-lg border border-input bg-background px-4 py-3 font-normal outline-none focus:ring-2 focus:ring-ring" placeholder="Seu e-mail ou número com DDD" /></label>
              <label className="flex items-start gap-3 text-xs leading-relaxed text-muted-foreground"><input type="checkbox" checked={consent} onChange={(e) => setConsent(e.target.checked)} className="mt-0.5 h-4 w-4 accent-primary" required /><span>Autorizo o uso dos dados informados para receber meu resultado e contato relacionado a este material. Consulte a política de privacidade: <strong>[INSERIR LINK DA POLÍTICA LGPD]</strong>. Posso solicitar a exclusão dos dados pelo canal indicado na política.</span></label>
              <button type="submit" disabled={!consent || sending} className="w-full rounded-xl quiz-gradient px-6 py-4 font-bold text-primary-foreground disabled:cursor-not-allowed disabled:opacity-50">{sending ? "Enviando..." : "Ver meu resultado"}</button>
            </form>
          </motion.section>
        )}

        {stage === "analysis" && (
          <motion.section key="analysis" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="w-full max-w-md py-12 text-center">
            <div className="mx-auto mb-5 h-12 w-12 animate-spin rounded-full border-4 border-muted border-t-primary" />
            <h2 className="mb-2 text-2xl font-extrabold text-foreground">Organizando seu resultado...</h2>
            <p className="text-muted-foreground">Estamos reunindo suas respostas para mostrar um caminho inicial.</p>
          </motion.section>
        )}

        {stage === "result" && (
          <motion.section key="result" initial={{ opacity: 0, y: 18 }} animate={{ opacity: 1, y: 0 }} className="w-full max-w-2xl">
            <div className="mb-7 text-center">
              <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full quiz-gradient-secondary"><CheckCircle2 className="h-7 w-7 text-secondary-foreground" /></div>
              <p className="mb-2 text-sm font-bold uppercase tracking-widest text-secondary">Seu resultado</p>
              <h2 className="mb-3 text-3xl font-extrabold text-foreground">Seu perfil: {profile}</h2>
              <p className="text-muted-foreground">Olá, {name}. Seu objetivo é <strong>{answers.goal}</strong>. Você contou que sua principal dificuldade é: <strong>{answers.difficulty}</strong>.</p>
            </div>
            <div className="mb-5 rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="mb-2 text-lg font-bold text-foreground">Um caminho para começar</h3>
              <p className="text-sm leading-relaxed text-muted-foreground">O {productName} apresenta conceitos e etapas iniciais de marketing digital. Ele pode ajudar a organizar seus estudos sobre escolha de nicho, divulgação de produtos e uso de redes sociais, especialmente diante da dificuldade que você informou: <strong>{answers.difficulty}</strong>.</p>
              <p className="mt-3 text-xs text-muted-foreground">O guia é educativo e não garante renda, vendas ou resultados específicos.</p>
            </div>
            <div className="mb-5 rounded-2xl border border-border bg-card p-6 shadow-card">
              <h3 className="mb-4 text-xl font-extrabold text-foreground">{productName}</h3>
              <p className="mb-4 text-sm text-muted-foreground">Material digital sobre como iniciar no marketing digital, escolher nichos, divulgar produtos como afiliado e usar redes sociais para atrair público.</p>
              <h4 className="mb-2 font-bold text-foreground">O que você encontra no guia</h4>
              <ul className="mb-5 space-y-2 text-sm text-muted-foreground"><li>✓ Orientações para quem está começando</li><li>✓ Noções de escolha de nicho</li><li>✓ Estratégias de divulgação como afiliado</li><li>✓ Ideias para usar redes sociais</li><li>✓ Acesso digital conforme as condições da plataforma de pagamento</li></ul>
              <div className="mb-5 text-center"><p className="text-sm text-muted-foreground">Preço informado</p><p className="text-4xl font-extrabold text-foreground">R$ 19,90</p></div>
              <button onClick={buy} className="w-full rounded-xl quiz-gradient px-6 py-4 text-center text-lg font-bold text-primary-foreground shadow-elevated transition-transform hover:scale-[1.01]">Conhecer o guia e continuar <ArrowRight className="ml-2 inline h-5 w-5" /></button>
              <p className="mt-3 text-center text-xs text-muted-foreground">A compra é processada na página segura da plataforma de pagamento.</p>
            </div>
            <div className="rounded-2xl border border-border bg-card p-6">
              <h3 className="mb-3 text-lg font-extrabold text-foreground">Perguntas frequentes</h3>
              {[
                ["O guia é indicado para iniciantes?", "A descrição do produto informa que o conteúdo aborda os primeiros passos no marketing digital."],
                ["Como recebo o material?", "Consulte as instruções e condições apresentadas na página de pagamento após a compra."],
                ["Existe garantia?", "[PREENCHER com o prazo e as condições reais de garantia, conforme a política da plataforma. Não publicar até confirmar.]"],
                ["O guia garante renda ou vendas?", "Não. Resultados dependem de vários fatores e não são garantidos."],
              ].map(([question, answer], index) => <div key={question} className="border-t border-border py-3"><button onClick={() => setFaqOpen(faqOpen === index ? null : index)} className="flex w-full justify-between gap-4 text-left text-sm font-semibold text-foreground">{question}<span>{faqOpen === index ? "−" : "+"}</span></button>{faqOpen === index && <p className="pt-2 text-sm leading-relaxed text-muted-foreground">{answer}</p>}</div>)}
            </div>
            <p className="mt-5 text-center text-xs text-muted-foreground">{leadNotice}</p>
          </motion.section>
        )}
      </AnimatePresence>
    </main>
  );
};

export default Index;
