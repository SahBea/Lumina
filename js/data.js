// ============================================
// LUMINA - Mock Data Engine
// ============================================

const TAGS = [
  'Romance', 'Fantasia', 'Drama', 'Aventura', 'Ficção Científica',
  'Terror', 'Comédia', 'Mistério', 'Ação', 'Sobrenatural',
  'Slice of Life', 'Angst', 'Fluff', 'AU', 'Crossover',
  'Enemies to Lovers', 'Slow Burn', 'Found Family', 'Dark', 'LGBTQ+'
];

const USERS = [
  { id: 'u1', name: 'Luna Estrela', avatar: '🌙', bio: 'Escritora de fantasias sob o luar. ✨', followers: 1247, following: 89, stories: 12 },
  { id: 'u2', name: 'Rafael Storm', avatar: '⚡', bio: 'Mestre das reviravoltas. Espere o inesperado.', followers: 3891, following: 156, stories: 8 },
  { id: 'u3', name: 'Sakura Ink', avatar: '🌸', bio: 'Fanfics e café. Não necessariamente nessa ordem.', followers: 892, following: 234, stories: 23 },
  { id: 'u4', name: 'Viktor Noir', avatar: '🖤', bio: 'Dark romance é minha especialidade.', followers: 2156, following: 67, stories: 6 },
  { id: 'u5', name: 'Amélia Writes', avatar: '📝', bio: 'Cada capítulo é uma aventura.', followers: 567, following: 312, stories: 15 },
];

const STORIES = [
  {
    id: 's1', title: 'Entre Estrelas e Sombras', author: USERS[0], cover: '🌌',
    synopsis: 'Quando Lyra descobre que pode caminhar entre dimensões, ela encontra um garoto preso em um mundo que está desaparecendo. Agora, ela tem sete noites para salvá-lo — e para entender por que seu coração bate mais forte cada vez que ele sorri.',
    tags: ['Romance', 'Fantasia', 'Slow Burn', 'Aventura'],
    likes: 4521, views: 18920, comments: 342, chapters: 24, status: 'Em andamento',
    updatedAt: '2026-05-03', createdAt: '2026-01-15',
    hypeScore: 94,
    chapterList: [
      { id: 'c1', title: 'O Primeiro Brilho', content: generateChapterContent('Entre Estrelas e Sombras', 1), likes: 892, comments: 67 },
      { id: 'c2', title: 'Fragmentos do Crepúsculo', content: generateChapterContent('Entre Estrelas e Sombras', 2), likes: 756, comments: 45 },
      { id: 'c3', title: 'A Dança das Dimensões', content: generateChapterContent('Entre Estrelas e Sombras', 3), likes: 934, comments: 89 },
    ]
  },
  {
    id: 's2', title: 'Código Vermelho', author: USERS[1], cover: '🔴',
    synopsis: 'Em 2089, hackers são os novos heróis. Maya, uma programadora prodígio, descobre uma conspiração que pode destruir a última cidade livre da Terra. Mas o líder rebelde que deveria ser seu aliado esconde segredos perigosos.',
    tags: ['Ficção Científica', 'Ação', 'Enemies to Lovers', 'Mistério'],
    likes: 7832, views: 32100, comments: 589, chapters: 31, status: 'Completa',
    updatedAt: '2026-04-28', createdAt: '2025-09-10',
    hypeScore: 88,
    chapterList: [
      { id: 'c1', title: 'Protocolo Zero', content: generateChapterContent('Código Vermelho', 1), likes: 1203, comments: 98 },
      { id: 'c2', title: 'Firewall', content: generateChapterContent('Código Vermelho', 2), likes: 1089, comments: 76 },
      { id: 'c3', title: 'Decrypt', content: generateChapterContent('Código Vermelho', 3), likes: 1345, comments: 112 },
    ]
  },
  {
    id: 's3', title: 'Flores de Papel', author: USERS[2], cover: '🌺',
    synopsis: 'Duas garotas se conhecem em uma livraria antiga em Kyoto. Entre origamis e segredos, descobrem que o amor pode florescer nos lugares mais inesperados — e que algumas histórias são escritas pelo destino.',
    tags: ['Romance', 'LGBTQ+', 'Fluff', 'Slice of Life'],
    likes: 5678, views: 24500, comments: 456, chapters: 18, status: 'Em andamento',
    updatedAt: '2026-05-02', createdAt: '2025-12-01',
    hypeScore: 91,
    chapterList: [
      { id: 'c1', title: 'O Primeiro Origami', content: generateChapterContent('Flores de Papel', 1), likes: 987, comments: 78 },
      { id: 'c2', title: 'Tinta e Pétalas', content: generateChapterContent('Flores de Papel', 2), likes: 876, comments: 65 },
      { id: 'c3', title: 'Sussurros de Papel', content: generateChapterContent('Flores de Papel', 3), likes: 1023, comments: 91 },
    ]
  },
  {
    id: 's4', title: 'O Último Vampiro de Veneza', author: USERS[3], cover: '🧛',
    synopsis: 'Dante não escolheu ser imortal. Após séculos de solidão em Veneza, ele encontra uma mortal que não tem medo dele. Mas o passado sombrio de Dante está prestes a alcançá-los, e desta vez, a escuridão quer ficar.',
    tags: ['Dark', 'Romance', 'Sobrenatural', 'Angst'],
    likes: 9234, views: 41200, comments: 721, chapters: 35, status: 'Completa',
    updatedAt: '2026-03-15', createdAt: '2025-06-20',
    hypeScore: 97,
    chapterList: [
      { id: 'c1', title: 'Sangue e Névoa', content: generateChapterContent('O Último Vampiro de Veneza', 1), likes: 1567, comments: 134 },
      { id: 'c2', title: 'A Máscara Cai', content: generateChapterContent('O Último Vampiro de Veneza', 2), likes: 1423, comments: 119 },
      { id: 'c3', title: 'Eternidade', content: generateChapterContent('O Último Vampiro de Veneza', 3), likes: 1678, comments: 156 },
    ]
  },
  {
    id: 's5', title: 'Cartas para Ninguém', author: USERS[4], cover: '💌',
    synopsis: 'Ele escreve cartas que nunca envia. Ela encontra uma por acaso em um banco de praça. Começa uma busca pelo autor misterioso que vai mudar a vida dos dois para sempre.',
    tags: ['Romance', 'Drama', 'Slow Burn', 'Found Family'],
    likes: 3456, views: 15800, comments: 278, chapters: 14, status: 'Em andamento',
    updatedAt: '2026-05-01', createdAt: '2026-02-14',
    hypeScore: 82,
    chapterList: [
      { id: 'c1', title: 'A Carta Perdida', content: generateChapterContent('Cartas para Ninguém', 1), likes: 654, comments: 45 },
      { id: 'c2', title: 'Rastros de Tinta', content: generateChapterContent('Cartas para Ninguém', 2), likes: 598, comments: 38 },
      { id: 'c3', title: 'Encontro às Cegas', content: generateChapterContent('Cartas para Ninguém', 3), likes: 712, comments: 52 },
    ]
  },
  {
    id: 's6', title: 'Academia dos Elementais', author: USERS[0], cover: '🔥',
    synopsis: 'Em um mundo onde adolescentes controlam os elementos, Kai — o único sem poderes — é aceito na prestigiada Academia Luminar. O que ninguém espera é que seu maior poder seja algo que nenhum professor consegue explicar.',
    tags: ['Fantasia', 'Aventura', 'Found Family', 'AU'],
    likes: 6789, views: 28900, comments: 512, chapters: 22, status: 'Em andamento',
    updatedAt: '2026-04-30', createdAt: '2025-10-05',
    hypeScore: 85,
    chapterList: [
      { id: 'c1', title: 'Sem Faísca', content: generateChapterContent('Academia dos Elementais', 1), likes: 1102, comments: 87 },
      { id: 'c2', title: 'Teste de Fogo', content: generateChapterContent('Academia dos Elementais', 2), likes: 998, comments: 73 },
      { id: 'c3', title: 'O Elemento Oculto', content: generateChapterContent('Academia dos Elementais', 3), likes: 1234, comments: 96 },
    ]
  }
];

function generateChapterContent(storyTitle, chapterNum) {
  const paragraphs = [
    `A noite caía suavemente sobre a cidade, pintando o céu com tons de violeta e índigo. Era naquele momento mágico entre o dia e a escuridão que as histórias mais extraordinárias começavam. E esta, a história de ${storyTitle}, não seria diferente.`,
    `Os passos ecoavam pelo corredor silencioso, cada um carregando o peso de decisões ainda não tomadas. O ar estava denso, quase palpável, como se o próprio universo prendesse a respiração esperando pelo próximo movimento. Não havia volta — essa era a única certeza.`,
    `"Você realmente acredita que isso vai funcionar?" A pergunta pairou no ar como fumaça, se dissipando lentamente entre eles. Os olhos se encontraram, e naquele breve instante, mil palavras foram ditas em silêncio. Algumas promessas não precisam de voz.`,
    `O vento mudou de direção, trazendo consigo o perfume de jasmim e memórias de um tempo que parecia pertencer a outra vida. Cada folha que dançava no ar contava uma parte da história — fragmentos de um passado que insistia em não ser esquecido.`,
    `A biblioteca era um labirinto de segredos. Cada estante guardava não apenas livros, mas portais para mundos onde o impossível era apenas o começo. As páginas amareladas sussurravam histórias de amor, guerra, traição e redenção para quem tivesse paciência de ouvir.`,
    `O relógio marcava meia-noite quando a primeira estrela cadente cortou o céu. Dizem que estrelas cadentes realizam desejos, mas naquela noite, o desejo mais profundo já havia sido feito — e o universo estava prestes a responder de uma forma que ninguém esperava.`,
    `As mãos tremiam, não de medo, mas de antecipação. O momento que havia sido planejado por meses finalmente chegara. Cada detalhe estava no lugar, cada peça do quebra-cabeça cuidadosamente posicionada. Agora, só restava dar o primeiro passo.`,
    `A chuva começou sem aviso, transformando as ruas em espelhos que refletiam as luzes da cidade. Duas silhuetas se encontraram sob a marquise de uma antiga confeitaria, e o acaso — ou seria o destino? — decidiu reescrever suas histórias naquele exato momento.`,
    `"Eu sempre soube que você voltaria," disse ela, sem tirar os olhos do horizonte. Sua voz era calma como um rio no verão, mas por baixo da superfície, correntes poderosas se moviam. Alguns sentimentos são oceanos disfarçados de lagoas.`,
    `O capítulo ${chapterNum} de ${storyTitle} revelava camadas que nenhum leitor esperava encontrar. Como uma pintura impressionista, de longe parecia uma coisa, mas de perto, os detalhes contavam uma história completamente diferente. E era nos detalhes que a magia verdadeira se escondia.`
  ];
  return paragraphs.join('\n\n');
}

const COMMENTS_DB = {
  's1_c1': [
    { id: 'cm1', user: USERS[2], text: 'Que início INCRÍVEL! Já estou apaixonada pela Lyra 💜', likes: 34, time: '2h atrás' },
    { id: 'cm2', user: USERS[4], text: 'O worldbuilding é de outro nível. Preciso do próximo capítulo AGORA', likes: 21, time: '5h atrás' },
    { id: 'cm3', user: USERS[3], text: 'A descrição das dimensões me deu arrepios. Obra-prima.', likes: 18, time: '1d atrás' },
  ],
  's4_c1': [
    { id: 'cm4', user: USERS[0], text: 'Viktor, você fez de novo. Estou CHORANDO no primeiro capítulo.', likes: 56, time: '1h atrás' },
    { id: 'cm5', user: USERS[2], text: 'Dark romance feito direito. Dante é fascinante e aterrorizante ao mesmo tempo.', likes: 43, time: '3h atrás' },
  ]
};

// State Management
const AppState = {
  currentUser: USERS[0],
  currentView: 'home',
  currentStory: null,
  currentChapter: 0,
  favorites: ['s1', 's4'],
  following: ['u2', 'u3'],
  readingProgress: { 's1': { chapter: 1, scroll: 0.35 }, 's4': { chapter: 2, scroll: 0.8 } },
  readerSettings: {
    fontSize: 18,
    fontFamily: "'Merriweather', serif",
    theme: 'dark',
    mode: 'scroll',  // 'scroll' or 'page'
    lineHeight: 1.8,
  },
  drafts: [
    { id: 'd1', title: 'Meu Novo Romance', chapters: [{ title: 'Capítulo 1 - O Começo', content: 'Era uma vez...' }], tags: ['Romance', 'Drama'], synopsis: 'Uma história sobre encontros e desencontros.', createdAt: '2026-05-01' }
  ],
  uploadedFiles: [],
  searchQuery: '',
  activeTab: 'discover',
};

function saveState() {
  try {
    localStorage.setItem('lumina_state', JSON.stringify({
      favorites: AppState.favorites,
      following: AppState.following,
      readingProgress: AppState.readingProgress,
      readerSettings: AppState.readerSettings,
      drafts: AppState.drafts,
      uploadedFiles: AppState.uploadedFiles,
    }));
  } catch(e) { console.warn('Could not save state:', e); }
}

function loadState() {
  try {
    const saved = JSON.parse(localStorage.getItem('lumina_state'));
    if (saved) {
      Object.assign(AppState, saved);
    }
  } catch(e) { console.warn('Could not load state:', e); }
}
