import { ProductItem, StoreCategory, HomePageConfig } from '../types';

export const INITIAL_HOME_CONFIG: HomePageConfig = {
  announcementText: '🔥 Envio Express em até 2h para todo o DF • Loja Física no Liberty Mall Asa Norte • WhatsApp: (61) 98357-1904',
  heroTitle: 'EQUIPAMENTOS DE ELITE PARA TATUAGEM & PIERCING',
  heroSubtitle: 'Distribuidora oficial das melhores marcas mundiais: tintas importadas, cartuchos cirúrgicos de precisão, biossegurança rigorosa e coworking exclusivo no coração de Brasília.',
  heroBadge: 'DISTRIBUIDORA OFICIAL • ROYAL SUPPLY & STUDIO',
  heroButtonText: 'Explorar Catálogo Completo',
  whatsappNumber: '5561983571904',
  whatsappDisplay: '(61) 98357-1904',
  storeAddress: 'SCN Q 2 Bloco D, Shopping Liberty Mall, Royal Tattoo - Asa Norte, Brasília - DF, 70077-900',
  businessHours: 'Segunda a Sexta: 09:00 às 21:00 | Sábado: 09:00 às 18:00 | Domingo: Horários Agendados',
  instagramSupply: 'https://instagram.com/royaltattoo.supply',
  instagramStudio: 'https://instagram.com/royaltattoo.studio',
};

export const STORE_CATEGORIES: StoreCategory[] = [
  { id: 'todos', name: 'Todos os Produtos', subtitle: 'Catálogo Geral', icon: 'Sparkles' },
  { id: 'tintas', name: 'Tintas & Pigmentos', subtitle: 'Dynamic & Importadas', icon: 'Droplets' },
  { id: 'cartuchos', name: 'Cartuchos & Agulhas', subtitle: 'Arkham, Scarlat & WJX', icon: 'Zap' },
  { id: 'biosseguranca', name: 'Biossegurança & Higiene', subtitle: 'EPIs & Assepsia', icon: 'ShieldCheck' },
  { id: 'cuidados', name: 'Cuidados & Cicatrização', subtitle: 'Transfers, Vaselinas & Géis', icon: 'HeartHandshake' },
  { id: 'acessorios', name: 'Acessórios & Treino', subtitle: 'Peles Artificiais & Suportes', icon: 'Sliders' },
  { id: 'coworking', name: 'Espaço & Bancadas', subtitle: 'Locação para Artistas', icon: 'Store' },
];

export const INITIAL_PRODUCTS: ProductItem[] = [
  {
    id: 'prod-dynamic-triple-black',
    name: 'Tinta Dynamic Triple Black 240ml',
    brand: 'Dynamic Ink',
    category: 'tintas',
    price: 450.00,
    originalPrice: 489.00,
    image: '/products/dynamic-triple-black.png',
    description: 'A tinta preta mais prestigiada do planeta para tatuadores de realismo, blackout e linhas sólidas. Três vezes mais pigmentada que o preto comum, proporciona pretos profundos que cicatrizam impecavelmente sem tom azulado.',
    specs: {
      volume: '240ml (8oz)',
      anvisa: 'Registro Anvisa Ativo',
      usage: 'Traços escuros, preenchimentos sólidos e contrastes dramáticos em realismo',
      compatibility: 'Compatível com todas as máquinas de tatuagem rotativas, bobinas e pens'
    },
    inStock: true,
    stockQuantity: 18,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Mais Vendido Mundial'
  },
  {
    id: 'prod-dynamic-triple-white',
    name: 'Tinta Dynamic Triple White 240ml',
    brand: 'Dynamic Ink',
    category: 'tintas',
    price: 450.00,
    originalPrice: 480.00,
    image: '/products/dynamic-triple-white.png',
    description: 'Pigmento branco com tripla concentração de dióxido de titânio. Ideal para pontos de luz (highlights), misturas de tons de cinza para realismo preto e cinza (black and grey) e retoques em peles difíceis.',
    specs: {
      volume: '240ml (8oz)',
      anvisa: 'Registro Anvisa Ativo',
      usage: 'Highlights, pontos de brilho, misturas de cinza e cobertura',
      compatibility: 'Ideal para diluições personalizadas de sumi e wash'
    },
    inStock: true,
    stockQuantity: 12,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Brilho Supremo'
  },
  {
    id: 'prod-dynamic-black-240',
    name: 'Tinta Dynamic Regular Black 240ml',
    brand: 'Dynamic Ink',
    category: 'tintas',
    price: 380.00,
    image: '/products/dynamic-black-240.png',
    description: 'A fórmula clássica e tradicional da Dynamic. Fluidez lendária que entra facilmente na pele proporcionando tons consistentes do começo ao fim da sessão.',
    specs: {
      volume: '240ml (8oz)',
      anvisa: 'Registro Anvisa Ativo',
      usage: 'Traço fino, sombreado suave e preenchimento versátil',
      compatibility: 'Universal'
    },
    inStock: true,
    stockQuantity: 15,
    isBestSeller: false,
    badge: 'Clássico'
  },
  {
    id: 'prod-cartucho-arkham-1',
    name: 'Cartucho Arkham Precision (Unidade)',
    brand: 'Arkham',
    category: 'cartuchos',
    price: 10.00,
    image: '/products/cartucho-arkham.png',
    description: 'Cartucho cirúrgico com corpo de policarbonato médico transparente e membrana interna anti-refluxo de tensão precisa. Proporciona traços consistentes e fluxo equilibrado de pigmento.',
    specs: {
      needleType: 'Round Liner / Round Shader / Magnum M1',
      material: 'Aço inoxidável cirúrgico 316L',
      anvisa: 'Esterilizado por Gás Óxido de Etileno (EO Gas)',
      compatibility: 'Máquinas Pen e grips universais Cheyenne/FK Irons'
    },
    inStock: true,
    stockQuantity: 180,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Alta Precisão'
  },
  {
    id: 'prod-cartucho-scarlat-1',
    name: 'Cartucho Scarlat Tattoo (Unidade)',
    brand: 'Scarlat',
    category: 'cartuchos',
    price: 10.00,
    image: '/products/cartucho-scarlat.jpg',
    description: 'Desenvolvido por artistas para artistas. Bico fino de visualização nítida que não espirra tinta, perfeito para trabalhos minuciosos de micro-realismo e texturas.',
    specs: {
      needleType: 'Variadas configurações RL/RS/MG',
      material: 'Aço cirúrgico 316L Long Taper',
      unit: '1 Unidade estéril blister individual'
    },
    inStock: true,
    stockQuantity: 140,
    isBestSeller: true,
    badge: 'Popular'
  },
  {
    id: 'prod-cartucho-wjx-ultra',
    name: 'Cartuchos WJX Ultra 0603RL (Caixa c/ 20 UND)',
    brand: 'WJX',
    category: 'cartuchos',
    price: 207.00,
    originalPrice: 229.00,
    image: '/products/cartucho-wjx-ultra.png',
    description: 'A referência internacional em cartuchos de calibre fino 0.20mm (06). Agulhas agrupadas com extrema firmeza para fios de cabelo em retratos realistas, pontilhismo e fine line impecável.',
    specs: {
      volume: 'Caixa com 20 unidades lacradas',
      needleType: '0603 Round Liner (Bugpin 0.20mm)',
      material: 'Medical Grade PC + Cirúrgico 316L',
      anvisa: 'Certificação Internacional ISO 13485 / Anvisa'
    },
    inStock: true,
    stockQuantity: 10,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Padrão Ouro Realismo'
  },
  {
    id: 'prod-cartucho-rattori-5',
    name: 'Cartucho Rattori Pro (Kit com 5 UND)',
    brand: 'Rattori',
    category: 'cartuchos',
    price: 42.25,
    originalPrice: 50.00,
    image: '/products/cartucho-rattori.jpg',
    description: 'Cartuchos com ponta anatômica e sistema elástico de alta estabilidade lateral. Reduz a trepidação da agulha mesmo em altas voltagens.',
    specs: {
      unit: 'Kit com 5 unidades em blister individual',
      material: 'Aço temperado 316L',
      usage: 'Traço firme e sombreamentos gradativos'
    },
    inStock: true,
    stockQuantity: 45,
    isBestSeller: false,
    badge: 'Economia'
  },
  {
    id: 'prod-cartucho-katana-5',
    name: 'Cartucho Katana Odd Sheep (Kit com 5 UND)',
    brand: 'Odd Sheep',
    category: 'cartuchos',
    price: 32.25,
    image: '/products/cartucho-katana.webp',
    description: 'Cartuchos Odd Sheep Katana Edition. Geometria afiada como lâmina, bico fosco anti-reflexo que otimiza o controle de saturação da pele.',
    specs: {
      unit: '5 Unidades lacradas',
      anvisa: '100% esterilizado EO Gas',
      compatibility: 'Encaixe universal'
    },
    inStock: true,
    stockQuantity: 30,
    badge: 'Edição Katana'
  },
  {
    id: 'prod-vaselina-reilly',
    name: 'Vaselina Reilly Tattoo 500g',
    brand: 'Reilly Tattoo',
    category: 'cuidados',
    price: 60.00,
    originalPrice: 69.90,
    image: '/products/vaselina-reilly.jpg',
    description: 'A vaselina mais confiada pelos tatuadores brasileiros. Enriquecida com ativos emolientes, desliza com suavidade extraordinária, não obstrui as agulhas e reduz a vermelhidão durante a pigmentação.',
    specs: {
      volume: '500g',
      anvisa: 'Dermatologicamente Testado Anvisa',
      usage: 'Durante todo o procedimento de tatuagem'
    },
    inStock: true,
    stockQuantity: 28,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Indispensável'
  },
  {
    id: 'prod-vasigel-finalizador',
    name: 'Vasigel Finalizador Calmante Reilly 300g',
    brand: 'Reilly Tattoo',
    category: 'cuidados',
    price: 30.00,
    image: '/products/vasigel-finalizador.webp',
    description: 'Gel finalizador adstringente com ação refrescante instantânea. Fecha os poros, estanca o sangramento superficial de plasma e prepara a pele para fotos de alta definição.',
    specs: {
      volume: '300g com válvula dosadora',
      usage: 'Aplicação ao final do trabalho e antes da fotografia/curativo',
      anvisa: 'Aprovado Anvisa'
    },
    inStock: true,
    stockQuantity: 22,
    badge: 'Efeito Imediato'
  },
  {
    id: 'prod-vaselina-jelly',
    name: 'Vaselina Jelly Petroleum 440g',
    brand: 'Jelly',
    category: 'cuidados',
    price: 89.90,
    image: '/products/vaselina-jelly.jpg',
    description: 'Geleia de vaselina 100% pura com tripla purificação. Hipoalergênica, protege a barreira cutânea e impede perda de umidade natural da pele recém tatuada.',
    specs: {
      volume: '440g',
      material: '100% Pure White Petrolatum'
    },
    inStock: true,
    stockQuantity: 16,
    badge: 'Grau Médico'
  },
  {
    id: 'prod-transfer-ink-move',
    name: 'Transfer de Decalque Ink Move 240g',
    brand: 'Ink Move',
    category: 'cuidados',
    price: 49.90,
    originalPrice: 59.90,
    image: '/products/transfer-ink-move.png',
    description: 'Fixador de decalque formulado para máxima durabilidade. Não borra, fixa o estêncil com traços limpos e resiste à fricção de papel toalha e vaselina durante 8 horas consecutivas.',
    specs: {
      volume: '240g',
      usage: 'Aplicação na pele limpa antes de fixar o papel hectográfico',
      anvisa: 'Reg. Cosmético Grau II'
    },
    inStock: true,
    stockQuantity: 25,
    isBestSeller: true,
    badge: 'Fixação 8h+'
  },
  {
    id: 'prod-stencil-transfer-dark',
    name: 'Stencil Transfer Dark 120ml',
    brand: 'Dark Art',
    category: 'cuidados',
    price: 32.00,
    image: '/products/stencil-transfer-dark.png',
    description: 'Solução líquida potencializadora para transferência de estêncil em áreas difíceis (costelas, dobras e pele oleosa). Traço nítido em menos de 10 minutos de secagem.',
    specs: {
      volume: '120ml',
      usage: 'Transferência e fixação de decalques'
    },
    inStock: true,
    stockQuantity: 19
  },
  {
    id: 'prod-clean-ease-skincare',
    name: 'Clean Ease Skincare 1000ml Sabão Degermante',
    brand: 'Clean Ease',
    category: 'cuidados',
    price: 39.99,
    image: '/products/clean-ease-skincare.png',
    description: 'Sabonete líquido concentrado para limpeza da pele em processo de tatuagem. Remove o excesso de tinta sem irritar, graças ao pH neutro e extratos botânicos calmantes.',
    specs: {
      volume: '1000ml Concentrado (Rende até 5 Litros)',
      usage: 'Diluir em pisseta com água mineral ou destilada'
    },
    inStock: true,
    stockQuantity: 24,
    badge: 'Super Rende'
  },
  {
    id: 'prod-pele-artificial-artpig',
    name: 'Pele Artificial Silicone Artpig 20cm',
    brand: 'Artpig',
    category: 'acessorios',
    price: 35.00,
    image: '/products/pele-artificial-artpig.jpg',
    description: 'Pele de treino de silicone com espessura premium de 3mm. Reproduz com fidelidade a sensação tátil e a absorção de tinta da pele real, não mancha e aceita estêncil com facilidade.',
    specs: {
      unit: 'Placa 20cm x 15cm x 3mm',
      material: 'Silicone hipoalergênico denso',
      usage: 'Treinamento de realismo, fine line e criação de portfólio'
    },
    inStock: true,
    stockQuantity: 34,
    isBestSeller: true,
    isFeatured: true,
    badge: 'Treino Realista'
  },
  {
    id: 'prod-babador-preto',
    name: 'Babador Impermeável Preto (Pacote c/ 50 UND)',
    brand: 'Royal Clean',
    category: 'biosseguranca',
    price: 55.00,
    image: '/products/babador-preto.jpg',
    description: 'Babadores descartáveis em camada dupla: papel absorvente na superfície e filme plástico 100% estanque na base. Mantém a bancada protegida contra respingos e vazamentos.',
    specs: {
      unit: 'Pacote com 50 unidades',
      material: 'Papel celulose virgem + Filme de polietileno atóxico',
      usage: 'Forração de bancada e apoio do cliente'
    },
    inStock: true,
    stockQuantity: 50,
    isBestSeller: true,
    badge: 'EPI Essencial'
  },
  {
    id: 'prod-fita-crepe-preta',
    name: 'Fita Crepe Cirúrgica Preta 18x30',
    brand: 'Royal Tech',
    category: 'biosseguranca',
    price: 11.90,
    image: '/products/fita-crepe-preta.png',
    description: 'Fita adesiva preta de alta conformabilidade. Ideal para isolamento de cabos, prender o plástico protetor na máquina e compor a estética total black do estúdio.',
    specs: {
      unit: 'Rolo 18mm x 30m',
      material: 'Papel crepado tratado com adesivo acrílico sem resíduo'
    },
    inStock: true,
    stockQuantity: 80,
    badge: 'Econômico'
  },
  {
    id: 'prod-alcool-70',
    name: 'Álcool 70% Hospitalar Antisséptico 1000ml',
    brand: 'Hospitalar',
    category: 'biosseguranca',
    price: 12.00,
    image: '/products/alcool-70.jpg',
    description: 'Álcool etílico hidratado 70° INPM com eficácia germicida comprovada contra vírus e bactérias. Para higienização de bancadas, borrifadores e frascos.',
    specs: {
      volume: '1000ml (1 Litro)',
      anvisa: 'Registro Anvisa Hospitalar'
    },
    inStock: true,
    stockQuantity: 40
  },
  {
    id: 'prod-pharmafix-rolo',
    name: 'Pharmafix Curativo Filme Transparente Rolo 15cm x 10m',
    brand: 'Pharmafix',
    category: 'cuidados',
    price: 89.90,
    originalPrice: 110.00,
    image: '/products/pharmafix-rolo.webp',
    description: 'Filme adesivo respirável (segunda pele) que protege a tatuagem contra bactérias, água e fricção de roupas nos primeiros dias vitais da cicatrização.',
    specs: {
      unit: 'Rolo 15cm de largura por 10 metros de comprimento',
      material: 'Poliuretano semipermeável impermeável à água',
      usage: 'Curativo pós-tatuagem'
    },
    inStock: true,
    stockQuantity: 18,
    isBestSeller: true,
    badge: 'Cura Perfeita'
  },
  {
    id: 'prod-suporte-cartucho',
    name: 'Suporte de Cartucho Tropical Derm Base (50 UND)',
    brand: 'Tropical Derm',
    category: 'acessorios',
    price: 75.00,
    image: '/products/suporte-cartucho-tropical.png',
    description: 'Bases descartáveis para apoiar até 5 cartuchos simultaneamente na bancada sem risco de tombar ou misturar tintas.',
    specs: {
      unit: 'Pacote com 50 bases descartáveis',
      usage: 'Organização e segurança biológica na bancada'
    },
    inStock: true,
    stockQuantity: 25
  },
  {
    id: 'prod-protetor-clipcord',
    name: 'Protetor Plástico de Clip Cord / Máquina (50 UND)',
    brand: 'Safe Tattoo',
    category: 'biosseguranca',
    price: 16.00,
    image: '/products/protetor-clipcord.png',
    description: 'Envelopamento tubular plástico de fácil aplicação para cabos RCA e clip cords. Barreira obrigatória segundo normas sanitárias.',
    specs: {
      unit: 'Pacote com 50 protetores tubulares',
      material: 'Plástico transparente de alta densidade'
    },
    inStock: true,
    stockQuantity: 60
  },
  {
    id: 'prod-mascara-preta',
    name: 'Máscara Descartável Tripla Preta (50 UND)',
    brand: 'Safe Guard',
    category: 'biosseguranca',
    price: 25.00,
    image: '/products/mascara-descartavel.png',
    description: 'Máscaras triplas com filtro de retenção bacteriana BFE > 95%. Cor preta estilizada para estúdios modernos.',
    specs: {
      unit: 'Caixa com 50 unidades',
      anvisa: 'Certificada Anvisa / ABNT'
    },
    inStock: true,
    stockQuantity: 35
  },
  {
    id: 'prod-solidificador',
    name: 'Solidificador de Resíduos Líquidos 100g',
    brand: 'Eco Bio',
    category: 'biosseguranca',
    price: 18.00,
    image: '/products/solidificador.png',
    description: 'Pó superabsorvente que transforma restos de água contaminada e tintas em gel sólido em segundos, prevenindo derramamentos no lixo infectante.',
    specs: {
      volume: 'Pote 100g (Rende dezenas de descartes)',
      usage: 'Despejar 1 colher pequena no copo de lavagem antes do descarte'
    },
    inStock: true,
    stockQuantity: 30
  },
  {
    id: 'prod-bancada-royal-coworking',
    name: 'Locação de Bancada Completa - Royal Studio Asa Norte',
    brand: 'Royal Studio',
    category: 'coworking',
    price: 1600.00,
    originalPrice: 1800.00,
    image: '/products/bancada-royal-studio.png',
    description: 'Vaga mensal para tatuadores residentes e convidados no melhor espaço de Brasília! Localização privilegiada no Shopping Liberty Mall (Asa Norte). Incluso: maca profissional articulada, mocho ergonômico, iluminação de alta fidelidade para fotos, esterilização, descarte de lixo biológico hospitalar, recepção climatizada e suporte total do estúdio.',
    specs: {
      unit: 'Locação Mensal com Acesso Completo',
      usage: 'Tatuadores profissionais e Piercers residentes ou convidados (Guest Spot)',
      material: 'Ambiente aprovado por Vigilância Sanitária com infraestrutura de luxo'
    },
    inStock: true,
    stockQuantity: 3,
    isFeatured: true,
    badge: 'Coworking Exclusivo'
  }
];
