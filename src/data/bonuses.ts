export type Bonus = {
  emoji: string;
  name: string;
  value: string;
  description: string;
};

/** 5 bônus grátis — total R$ 935 */
export const BONUSES: Bonus[] = [
  {
    emoji: "✨",
    name: "Guia Tosa e Pelagem Sem Nós",
    value: "R$ 97",
    description:
      "Os segredos exatos de escovação por camadas, as ferramentas certas e o protocolo de desembaraço para evitar nós dolorosos, fugir das taxas extras do banho e tosa e nunca mais ver aquele olhar de decepção do seu cão.",
  },
  {
    emoji: "🥣",
    name: "Guia de Dieta e Alimentação por Raça",
    value: "R$ 147",
    description:
      "Cada raça tem um estômago e uma tendência diferente. Tenha em mãos o protocolo de resposta rápida para acalmar o estômago sensível e evitar uma ida desesperada de R$ 1.500+ ao veterinário de madrugada.",
  },
  {
    emoji: "💤",
    name: "Guia Anti-Ansiedade de Separação",
    value: "R$ 197",
    description:
      "Você vive refém de um “cão chiclete”? Use este protocolo de dessensibilização para curar a ansiedade de separação e finalmente sair de casa sem choro, uivo ou rodapé roído.",
  },
  {
    emoji: "🛑",
    name: "Guia Pare Pulos e Mordidas",
    value: "R$ 197",
    description:
      "Seu filhote fofo virou um “tubarão de terra”? Use este protocolo de reset imediato para acabar com as mordidas na brincadeira e os pulos nas visitas, instalando um “botão de desligar” permanente.",
  },
  {
    emoji: "🎫",
    name: "Atualizações Mensais Vitalícias no Web App",
    value: "R$ 297",
    description:
      "Todo mês entram novos jogos de treino, atividades de enriquecimento, exercícios de comportamento, lições atualizadas e soluções para os problemas mais comuns de cada raça, sem pagar nem um centavo a mais!",
  },
];
