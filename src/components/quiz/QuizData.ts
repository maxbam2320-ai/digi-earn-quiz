export interface Question {
  id: number;
  question: string;
  helper: string;
  options: string[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "O que você mais gostaria de aprender sobre marketing digital?",
    helper: "Vamos começar pelo seu principal objetivo.",
    options: [
      "Conhecer formas de divulgar produtos online",
      "Aprender a criar conteúdo para redes sociais",
      "Entender como funciona o trabalho como afiliado",
      "Conhecer melhor o marketing digital antes de decidir",
    ],
  },
  {
    id: 2,
    question: "Como você descreveria sua experiência hoje?",
    helper: "Não existe resposta certa ou errada.",
    options: [
      "Estou começando do zero",
      "Já pesquisei, mas ainda não coloquei em prática",
      "Já tentei algumas estratégias",
      "Já tenho alguma experiência",
    ],
  },
  {
    id: 3,
    question: "Qual é sua maior dificuldade neste momento?",
    helper: "Escolha o ponto que mais combina com sua situação.",
    options: [
      "Não sei por onde começar",
      "Tenho dificuldade para escolher um produto ou nicho",
      "Não sei como divulgar e alcançar pessoas",
      "Tenho dificuldade para organizar um plano de ação",
    ],
  },
  {
    id: 4,
    question: "O que você já tentou para aprender ou começar?",
    helper: "Isso ajuda a entender o que pode ser útil no seu próximo passo.",
    options: [
      "Ainda não tentei nada",
      "Assisti a vídeos e conteúdos gratuitos",
      "Segui dicas, mas fiquei sem um roteiro claro",
      "Já fiz cursos ou coloquei estratégias em prática",
    ],
  },
  {
    id: 5,
    question: "O que mais dificulta sua decisão de começar?",
    helper: "Queremos entender o obstáculo principal, sem julgamentos.",
    options: [
      "Falta de orientação passo a passo",
      "Pouco tempo disponível",
      "Não sei em quais informações confiar",
      "Insegurança sobre como aplicar o que aprendo",
    ],
  },
  {
    id: 6,
    question: "Qual formato de aprendizado funciona melhor para você?",
    helper: "Última pergunta antes de preparar seu resumo.",
    options: [
      "Um guia escrito, organizado por etapas",
      "Exemplos práticos para acompanhar",
      "Uma visão geral para entender o processo",
      "Ainda estou descobrindo",
    ],
  },
];
