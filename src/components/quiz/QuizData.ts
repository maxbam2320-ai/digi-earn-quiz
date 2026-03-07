export interface Question {
  id: number;
  question: string;
  options: string[];
}

export const questions: Question[] = [
  {
    id: 1,
    question: "Você já tentou ganhar dinheiro na internet?",
    options: [
      "Nunca tentei",
      "Já tentei mas não tive resultados",
      "Já conheço um pouco de marketing digital",
      "Já ganho algum dinheiro online",
    ],
  },
  {
    id: 2,
    question: "Quanto tempo por dia você poderia dedicar para criar uma renda extra?",
    options: [
      "30 minutos por dia",
      "1 hora por dia",
      "2 horas por dia",
      "Mais de 2 horas por dia",
    ],
  },
  {
    id: 3,
    question: "Qual dessas opções mais chama sua atenção?",
    options: [
      "Trabalhar de casa",
      "Ter uma renda extra online",
      "Criar conteúdo na internet",
      "Ganhar comissões divulgando produtos",
    ],
  },
  {
    id: 4,
    question: "Você gostaria de aprender um método simples para começar no marketing digital usando apenas celular ou computador?",
    options: [
      "Sim, quero aprender",
      "Talvez",
      "Tenho curiosidade",
      "Com certeza",
    ],
  },
  {
    id: 5,
    question: "Se existisse um guia simples mostrando o passo a passo para começar no marketing digital, você teria interesse?",
    options: ["Sim", "Claro", "Com certeza", "Quero aprender"],
  },
];
