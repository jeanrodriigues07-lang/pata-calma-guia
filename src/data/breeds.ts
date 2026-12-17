export type Breed = {
  id: string;
  /** Nome exibido nos chips */
  nome: string;
  /** Nome no meio da frase ("seu Shih-tzu", "seu vira-lata") */
  nomeTexto: string;
  /** Plural ("Shih-tzus") */
  plural: string;
  /** Artigo definido */
  artigo: "o" | "a";
  emoji: string;
  /** Traço do cérebro da raça */
  traco: string;
  /** Dor principal da raça */
  dor: string;
};

export const BREEDS: Breed[] = [
  {
    id: "vira-lata",
    nome: "Vira-lata",
    nomeTexto: "vira-lata",
    plural: "vira-latas",
    artigo: "o",
    emoji: "🐕",
    traco: "mistura única de instintos de várias raças ao mesmo tempo",
    dor: "Ele é esperto, mas imprevisível: um dia obedece, no outro foge no portão, late para tudo e destrói o que vê pela frente.",
  },
  {
    id: "shih-tzu",
    nome: "Shih-tzu",
    nomeTexto: "Shih-tzu",
    plural: "Shih-tzus",
    artigo: "o",
    emoji: "🐶",
    traco: "teimosia de cão de companhia da realeza",
    dor: "Ele faz xixi fora do lugar, “finge que não ouve” e chora sem parar quando você sai de casa.",
  },
  {
    id: "yorkshire",
    nome: "Yorkshire",
    nomeTexto: "Yorkshire",
    plural: "Yorkshires",
    artigo: "o",
    emoji: "🐕",
    traco: "coragem de caçador de ratos em um corpo minúsculo",
    dor: "Ele late para tudo e para todos, enfrenta cachorros dez vezes maiores e não sai do seu pé um segundo sequer.",
  },
  {
    id: "poodle",
    nome: "Poodle",
    nomeTexto: "Poodle",
    plural: "Poodles",
    artigo: "o",
    emoji: "🐩",
    traco: "inteligência altíssima que fica entediada muito rápido",
    dor: "Ele aprende rápido demais o que não deve, fica ansioso, late quando é contrariado e a pelagem vive embolando.",
  },
  {
    id: "pinscher",
    nome: "Pinscher",
    nomeTexto: "Pinscher",
    plural: "Pinschers",
    artigo: "o",
    emoji: "🐕",
    traco: "alerta máximo e latido territorial",
    dor: "Qualquer barulho vira uma crise de latidos, ele treme, rosna para as visitas e protege você de todo mundo.",
  },
  {
    id: "labrador",
    nome: "Labrador",
    nomeTexto: "Labrador",
    plural: "Labradores",
    artigo: "o",
    emoji: "🦮",
    traco: "energia de cão de trabalho e boca sempre ativa",
    dor: "Ele pula em todo mundo, puxa a guia com força, rói móveis e come qualquer coisa que encontra pela frente.",
  },
  {
    id: "pit-bull",
    nome: "Pit bull",
    nomeTexto: "Pit bull",
    plural: "Pit bulls",
    artigo: "o",
    emoji: "🐕",
    traco: "força e vontade de agradar que precisam de direção",
    dor: "Ele é um amor, mas puxa a guia como um trator e as pessoas atravessam a rua com medo dele.",
  },
  {
    id: "lhasa-apso",
    nome: "Lhasa Apso",
    nomeTexto: "Lhasa Apso",
    plural: "Lhasa Apsos",
    artigo: "o",
    emoji: "🐶",
    traco: "instinto de sentinela de mosteiro, independente e desconfiado",
    dor: "Ele é desconfiado com estranhos, rosna quando você mexe nas coisas dele e a pelagem vive cheia de nós.",
  },
  {
    id: "pug",
    nome: "Pug",
    nomeTexto: "Pug",
    plural: "Pugs",
    artigo: "o",
    emoji: "🐶",
    traco: "apego extremo ao tutor e uma gula sem limites",
    dor: "Ele não te deixa sozinho nem no banheiro, implora por comida o dia todo e ganha peso com facilidade.",
  },
  {
    id: "golden-retriever",
    nome: "Golden Retriever",
    nomeTexto: "Golden Retriever",
    plural: "Golden Retrievers",
    artigo: "o",
    emoji: "🦮",
    traco: "boca de cão de busca e uma empolgação que não tem fim",
    dor: "Ele pula de alegria em cada visita, mordisca as mãos, rouba objetos e solta pelo pela casa inteira.",
  },
];

export const getBreed = (id: string | null | undefined) =>
  BREEDS.find((b) => b.id === id) ?? null;
