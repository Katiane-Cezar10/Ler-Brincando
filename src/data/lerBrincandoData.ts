export const CHECKOUT_URL = 'https://pay.hotmart.com/D108822343N';

export const IMAGES = {
  hero: {
    src: '/src/assets/images/hero_ler_brincando_1796572086140.jpg',
    alt: 'Mesa com atividades de alfabetização impressas do Ler Brincando — folhas de vogais e de traçado das letras A, B e C — e lápis de cor, com mãe e filho fazendo a atividade juntos',
  },
  packOverview: {
    src: '/src/assets/images/atividades_mesa_pack_1796572087244.jpg',
    alt: 'Folhas de atividades de alfabetização impressas sobre a mesa, com flashcards, sílabas e lápis de cor',
  },
  phase1: {
    src: '/src/assets/images/fase1_letras_tracado_1796572087055.jpg',
    alt: 'Folha de atividade da Fase 1 com traçado das letras A, B, C e D e desenhos de avião, bola, casa e dado, com lápis de cor ao lado',
  },
  phase2: {
    src: '/src/assets/images/fase2_silabas_palavras_1796572088396.jpg',
    alt: 'Folha de atividade da Fase 2 com sílabas e palavras simples para juntar e ler, com lápis de cor ao lado',
  },
  phase3: {
    src: '/src/assets/images/fase3_leitura_escrita_1796572088428.jpg',
    alt: 'Atividade da Fase 3 de leitura e escrita, com frases e pequenos textos, e lápis de cor ao lado',
  },
  bonus: {
    src: '/src/assets/images/bonus_jogos_certificado_1796572089207.jpg',
    alt: 'Bônus do Ler Brincando sobre a mesa: flashcards do alfabeto, cartaz do alfabeto, bingo de letras, jogo da memória, dominó de sílabas e certificado infantil',
  },
} as const;

export const PAIN_POINTS = [
  'Seu filho só quer saber de tablet e celular.',
  'A professora pediu para praticar em casa, mas você não sabe por onde começar.',
  'Quando você tenta ensinar, vira briga. Ele perde o interesse em 2 minutos.',
  'Ele já está no 1º ano, confunde as letras, e você fica com medo de ele ficar para trás.',
  'Você trabalha, chega cansada, e ainda precisa inventar atividade.',
] as const;

export const HOW_IT_WORKS_STEPS = [
  {
    number: '01',
    title: 'Descubra a fase do seu filho',
    description:
      'O guia tem um teste rápido de 5 minutos. Você descobre se ele está na fase das letras, das sílabas ou das frases.',
  },
  {
    number: '02',
    title: 'Imprima a atividade do dia',
    description: 'Cada folha já diz o que fazer, em 1 frase. Nada de preparar nada.',
  },
  {
    number: '03',
    title: 'Brinque por 15 minutos',
    description:
      'Você faz junto, elogia, e para quando ele ainda está gostando. Amanhã tem mais.',
  },
] as const;

export interface PhaseItem {
  id: 'fase-1' | 'fase-2' | 'fase-3';
  kicker: string;
  ageLabel: string;
  title: string;
  countLabel: string;
  description: string;
  sampleInstruction: string;
  childStage: string;
  image: {
    src: string;
    alt: string;
  };
}

export const PHASES: PhaseItem[] = [
  {
    id: 'fase-1',
    kicker: 'Fase 1 · 4 anos',
    ageLabel: '4 anos',
    title: 'Descobrir as letras',
    countLabel: '40 atividades',
    description:
      'Traçado, alfabeto, sons e coordenação. Para a criança se familiarizar com as letras brincando.',
    sampleInstruction:
      'Exemplo de instrução na folha: "Cubra os pontilhados da letra A falando o som bem alto e pinte o avião."',
    childStage: 'Ainda está conhecendo as vogais, o som das letras e treinando o traçado com o lápis.',
    image: IMAGES.phase1,
  },
  {
    id: 'fase-2',
    kicker: 'Fase 2 · 5 anos',
    ageLabel: '5 anos',
    title: 'Juntar sílabas e palavras',
    countLabel: '40 atividades',
    description: 'Sílabas, palavras simples, jogos de memória e leitura com figuras.',
    sampleInstruction:
      'Exemplo de instrução na folha: "Junte as sílabas da esquerda, leia a palavra em voz alta e ligue ao desenho certo."',
    childStage: 'Já reconhece a maioria das letras, mas precisa de apoio para juntar sílabas e ler palavras curtas.',
    image: IMAGES.phase2,
  },
  {
    id: 'fase-3',
    kicker: 'Fase 3 · 6 a 7 anos',
    ageLabel: '6 a 7 anos',
    title: 'Ler e escrever com confiança',
    countLabel: '40 atividades',
    description: 'Frases, pequenos textos, ditado, escrita e compreensão.',
    sampleInstruction:
      'Exemplo de instrução na folha: "Leia a história curta com atenção e responda escrevendo uma frase sobre o desenho."',
    childStage: 'Já lê palavras simples, mas troca letras na hora de escrever ou trava em frases maiores.',
    image: IMAGES.phase3,
  },
];

export const BONUSES = [
  'Flashcards do alfabeto',
  '5 jogos prontos para imprimir',
  'Cartaz do alfabeto + cartaz das sílabas',
  'Certificado “Eu estou aprendendo a ler”',
  'Folha de acompanhamento da semana',
] as const;

export const FOR_WHOM = [
  'Seu filho tem 4 a 7 anos',
  'Você quer ajudar em casa, mas não sabe como',
  'Você tem 15 minutos por dia',
  'Você quer menos tela e mais brincadeira',
] as const;

export const NOT_FOR_WHOM = [
  'Você procura uma fórmula mágica para a criança aprender a ler em 7 dias — isso não existe',
  'Você quer substituir a escola — o Ler Brincando é um apoio, não um substituto',
  'Você não vai imprimir e fazer junto — o material sozinho não faz milagre',
] as const;

export const FAQ_ITEMS = [
  {
    question: '1. Meu filho tem 4 anos. Serve?',
    answer: 'Sim. Comece pela Fase 1. O guia tem um teste rápido para saber por onde começar.',
  },
  {
    question: '2. Meu filho já tem 7 anos e está no 2º ano. Serve?',
    answer:
      'Sim, se ele ainda está consolidando a leitura e a escrita. Use a Fase 3. Se ele já lê com fluência, o material pode ser fácil demais para ele.',
  },
  {
    question: '3. Preciso ser professora para usar?',
    answer: 'Não. O guia foi feito para mães. Cada atividade tem a instrução em 1 frase.',
  },
  {
    question: '4. Preciso imprimir tudo de uma vez?',
    answer: 'Não. Imprima só a atividade do dia. É 1 folha por dia.',
  },
  {
    question: '5. Funciona no celular?',
    answer:
      'Sim. Você recebe os PDFs e pode baixar no celular, tablet ou computador. Para usar, é só imprimir.',
  },
  {
    question: '6. E se meu filho não gostar?',
    answer:
      'Pare, tente outro dia, ou troque de atividade. O guia explica como lidar com isso. E você tem 7 dias de garantia.',
  },
  {
    question: '7. Quanto tempo por dia?',
    answer:
      '15 minutos. Se ele quiser mais, ótimo. Se não quiser, pare. Constância vale mais que quantidade.',
  },
  {
    question: '8. Como recebo o produto?',
    answer: 'Acesso imediato após a compra. Você recebe o link para baixar todos os PDFs.',
  },
] as const;

export const RECENT_BUYERS = [
  { name: 'Mariana S.', state: 'São Paulo (SP)' },
  { name: 'Camila R.', state: 'Minas Gerais (MG)' },
  { name: 'Juliana M.', state: 'Paraná (PR)' },
  { name: 'Fernanda L.', state: 'Bahia (BA)' },
  { name: 'Patrícia A.', state: 'Rio de Janeiro (RJ)' },
  { name: 'Aline C.', state: 'Rio Grande do Sul (RS)' },
  { name: 'Renata O.', state: 'Ceará (CE)' },
  { name: 'Beatriz F.', state: 'Pernambuco (PE)' },
  { name: 'Larissa G.', state: 'Goiás (GO)' },
  { name: 'Tatiana P.', state: 'Santa Catarina (SC)' },
] as const;

