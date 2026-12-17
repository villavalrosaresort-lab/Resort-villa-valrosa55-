import { ResortCatalog } from '../types/resort';

export const WHATSAPP_PRICE_TEXT = 'Confirmar o preço a partir do WhatsApp';

/**
 * Activos 100% reais enviados pelo Villa Valrosa Resort.
 * Todos os conteúdos são configuráveis aqui ou sincronizáveis futuramente via Gozo.
 */
export const OFFICIAL_ASSETS = {
  brandPoster:
    '/assets/aistudio/VidSaver.App_904215207_17890337784689308_5382790400877276497_n_5e8bba07.jpg',
  heroVideo:
    '/assets/aistudio/SnapTik.Net_7696114822286495008_hd_173118be.mp4',
  droneVideoPool:
    '/assets/aistudio/videoplayback_911ae2a2.mp4',
  droneVideoAlt:
    '/assets/aistudio/videoplayback__1__176cb55d.mp4',

  // Piscina, esplanada e áreas exteriores reais
  poolSunsetCascade: '/assets/aistudio/unnamed__1__49603c3f.jpg',
  poolTerraceSunset: '/assets/aistudio/transferir_218f1ade.jpeg',
  poolCocktailSunset: '/assets/aistudio/unnamed__3__795fe44e.jpg',

  // Gastronomia real do Restaurante Villa Valrosa
  dishCacusso:
    '/assets/aistudio/VidSaver.App_906286761_17890337838689308_3778812976488241925_n_8f38e2f7.jpg',
  dishFishPoolside: '/assets/aistudio/unnamed__2__efb3d37b.jpg',
  dishFishPoolsideHiRes:
    '/assets/aistudio/VidSaver.App_901941221_17890337793689308_1763776120096951611_n_13a853ee.jpg',
  dishPizzaPoolside:
    '/assets/aistudio/SnapTik.Net_7708114667834543392_3_382e8ef3.jpeg',
  dishChickenFries: '/assets/aistudio/unnamed__4__4e79db00.jpg',
  dishChickenComplete:
    '/assets/aistudio/VidSaver.App_897383689_17890337748689308_9095487559559992992_n_c7a13e58.jpg',
  dishSteakPlantain:
    '/assets/aistudio/VidSaver.App_905597775_17890337781689308_2133503237361645452_n_9441b6d8.jpg',
  dishCrispyChickenBeans:
    '/assets/aistudio/VidSaver.App_901838861_17890337802689308_9141609497348460578_n_1a215658.jpg',
  dishTakeawayBox: '/assets/aistudio/unnamed__5__65037f16.jpg',
  dishBurgerNight: '/assets/aistudio/unnamed_130705b3.png',

  // Eventos, música ao vivo e noites no resort
  eventSingerPool:
    '/assets/aistudio/VidSaver.App_660146032_17854947102689308_7116873562459332196_n.jpg_9a01e24a.webp',
  eventLiveMusicStage:
    '/assets/aistudio/VidSaver.App_659561683_17854947132689308_589959126863231140_n.jpg_6a35ff26.webp',
  eventStoneWallGuest:
    '/assets/aistudio/VidSaver.App_660068598_17854947177689308_2523662692371658579_n.jpg_32412c78.webp',
  eventGroupLadies:
    '/assets/aistudio/VidSaver.App_660454993_17854947204689308_9192041756539790011_n.jpg_f73a960a.webp',
  eventPhotocall1:
    '/assets/aistudio/VidSaver.App_659025427_17854947213689308_9038378630800939827_n.jpg_32957b0b.webp',
  eventPhotocall2:
    '/assets/aistudio/VidSaver.App_662249429_17854947222689308_760781698061927853_n.jpg_bc6769d5.webp',
  eventPhotocall3:
    '/assets/aistudio/VidSaver.App_662473865_17854947195689308_3143127001716112529_n.jpg_3bfcb274.webp',
  eventPhotocall4:
    '/assets/aistudio/VidSaver.App_659025423_17854947192689308_8444315822159767812_n.jpg_00cf94d1.webp',
  eventPhotocall5:
    '/assets/aistudio/VidSaver.App_660432141_17854947159689308_3948332961673744766_n.jpg_164bc585.webp',
  eventPhotocall6:
    '/assets/aistudio/VidSaver.App_660032033_17854947168689308_3359172444243652350_n.jpg_9f1edf9d.webp',
  eventPhotocall7:
    '/assets/aistudio/VidSaver.App_659790740_17854947111689308_7287046763441383917_n.jpg_9e02f2e1.webp',
  eventPhotocall8:
    '/assets/aistudio/VidSaver.App_662232142_17854947120689308_6470638020103441830_n.jpg__1__1fed049d.webp',
  eventPhotocall9:
    '/assets/aistudio/VidSaver.App_659080345_17854947141689308_3787186211371688195_n.jpg_fe8618cd.webp',
  eventPhotocall10:
    '/assets/aistudio/VidSaver.App_659684607_17854947150689308_8386493607994165089_n.jpg_46d59125.webp',
} as const;

export const RESORT_CONFIG: ResortCatalog = {
  contact: {
    name: 'Villa Valrosa Resort',
    tagline: 'O melhor espaço para relaxar, desfrutar e criar boas memórias.',
    addressShort: 'Zango 2, Zona Industrial · Luanda',
    addressFull: 'Zango 2, Zona Industrial, por trás das bombas Sonangol',
    city: 'Luanda',
    country: 'Angola',
    whatsappDisplay: '936 872 009',
    whatsappE164: '244936872009',
    instagramHandle: '@villavalrosa',
    instagramUrl: 'https://www.instagram.com/villavalrosa?evlk=cXZ5amQ5cm5qczFl',
    googleMapsShareUrl: 'https://share.google/bpGPGHnL6ZvlXong3',
    googleMapsEmbedQuery: 'Zango+2+Zona+Industrial+Luanda+Angola',
    officialVisualAsset: OFFICIAL_ASSETS.brandPoster,
  },

  about: {
    heroHeadline: 'Um refúgio de hospitalidade em Zango 2.',
    introParagraph:
      'O Villa Valrosa Resort nasce com uma missão clara: oferecer um espaço acolhedor, reservado e elegante onde famílias, casais e visitantes possam relaxar, desfrutar de boa gastronomia e criar boas memórias em Luanda.',
    philosophyTitle: 'Identidade e Filosofia',
    philosophyText:
      'A nossa marca combina a tranquilidade das palmeiras tropicais com a delicadeza da rosa — símbolo de cuidado nos detalhes, hospitalidade calorosa, piscina iluminada e noites culturais memoráveis.',
    historyTitle: 'História do Resort',
    historyText:
      '[Conteúdo institucional configurável] A história detalhada da fundação e evolução do Villa Valrosa Resort será integrada directamente pela equipa através do catálogo oficial ou pela plataforma Gozo.',
    experiencePoints: [
      'Ambiente reservado em Zango 2, por trás das bombas Sonangol',
      'Piscina ampla com cascata, iluminação nocturna e esplanada envolvente',
      'Restaurante com pratos da terra, grelhados, pizzas e cocktails ao pôr-do-sol',
      'Noites temáticas, eventos musicais e atendimento directo pelo WhatsApp',
    ],
    provisionalNotice:
      'Todos os preços de alojamento, pratos e eventos são confirmados directamente com a nossa equipa através do WhatsApp oficial (+244 936 872 009).',
  },

  highlights: [
    {
      index: '01',
      title: 'Alojamento com Privacidade',
      description:
        'Quartos e suítes pensados para descanso pleno, com conforto, privacidade e acesso às áreas de lazer do resort.',
      detail: 'Confirmar disponibilidade e preço a partir do WhatsApp',
    },
    {
      index: '02',
      title: 'Restaurante & Esplanada',
      description:
        'Pratos típicos como Cacusso grelhado, peixe fresco à beira da piscina, frango completo, pizzas artesanais, burgers e cocktails.',
      detail: 'Reserva independente de mesas e encomendas',
    },
    {
      index: '03',
      title: 'Piscina com Cascata & Lazer',
      description:
        'Ampla piscina rodeada por pedra natural, palmeiras e zonas de descanso para aproveitar o pôr-do-sol e o ambiente nocturno.',
      detail: 'Zango 2, Zona Industrial · Luanda',
    },
    {
      index: '04',
      title: 'Eventos & Noites Culturais',
      description:
        'Palco de encontros culturais, música ao vivo, noites Semba Yetu e celebrações privadas junto à piscina iluminada.',
      detail: 'Atendimento personalizado pelo +244 936 872 009',
    },
  ],

  rooms: [
    {
      id: 'suite-valrosa',
      name: 'Suíte Villa Valrosa',
      category: 'Suite',
      shortDescription:
        'A nossa categoria mais espaçosa, preparada para estadias tranquilas e ocasiões especiais no resort.',
      fullDescription:
        'Alojamento pensado para quem procura conforto superior e acesso imediato às áreas de piscina e restaurante. As fotografias oficiais do interior e a disponibilidade são enviadas pela equipa no contacto via WhatsApp.',
      capacityLabel: 'Consulte capacidade máxima',
      maxGuests: 2,
      priceLabel: WHATSAPP_PRICE_TEXT,
      amenities: [
        'Ar condicionado',
        'Acesso à área da piscina',
        'Serviço de restaurante próximo',
        'Atendimento directo via WhatsApp',
      ],
      imageUrl: null,
      imageAlt: 'Suíte Villa Valrosa — confirmar detalhes e fotografias pelo WhatsApp',
      featured: true,
    },
    {
      id: 'quarto-deluxe',
      name: 'Quarto Deluxe',
      category: 'Deluxe',
      shortDescription:
        'Quarto acolhedor para casais ou visitantes que valorizam sossego e conforto em Zango 2.',
      fullDescription:
        'Ideal para escapadinhas de fim-de-semana ou descanso após compromissos em Luanda. Solicite disponibilidade e detalhes directamente pelo WhatsApp oficial.',
      capacityLabel: 'Consulte capacidade máxima',
      maxGuests: 2,
      priceLabel: WHATSAPP_PRICE_TEXT,
      amenities: [
        'Ar condicionado',
        'Casa de banho privativa',
        'Acesso às áreas de lazer',
        'Estacionamento no recinto',
      ],
      imageUrl: null,
      imageAlt: 'Quarto Deluxe Villa Valrosa — confirmar detalhes pelo WhatsApp',
      featured: true,
    },
    {
      id: 'quarto-standard',
      name: 'Quarto Standard',
      category: 'Standard',
      shortDescription:
        'Acomodação funcional e reservada com as comodidades essenciais para uma estadia descansada.',
      fullDescription:
        'Opção prática para estadias curtas ou individuais, mantendo o ambiente tranquilo do Villa Valrosa Resort.',
      capacityLabel: 'Consulte capacidade máxima',
      maxGuests: 2,
      priceLabel: WHATSAPP_PRICE_TEXT,
      amenities: [
        'Ar condicionado',
        'Roupa de cama cuidada',
        'Apoio da recepção via WhatsApp',
      ],
      imageUrl: null,
      imageAlt: 'Quarto Standard Villa Valrosa Resort',
      featured: false,
    },
    {
      id: 'acomodacao-familiar',
      name: 'Acomodação Familiar',
      category: 'Familiar',
      shortDescription:
        'Espaço preparado para famílias ou pequenos grupos que pretendem desfrutar do resort juntos.',
      fullDescription:
        'Consulte a nossa equipa pelo WhatsApp para verificar a configuração disponível para o número de hóspedes da sua família ou grupo.',
      capacityLabel: 'Consulte capacidade para grupos',
      maxGuests: 4,
      priceLabel: WHATSAPP_PRICE_TEXT,
      amenities: [
        'Ar condicionado',
        'Proximidade à piscina e esplanada',
        'Atendimento personalizado',
      ],
      imageUrl: null,
      imageAlt: 'Acomodação Familiar Villa Valrosa Resort',
      featured: false,
    },
  ],

  restaurant: {
    name: 'Restaurante Villa Valrosa',
    subtitle: 'Sabores da terra, grelhados, pizzas e cocktails junto à piscina.',
    description:
      'Desfrute das nossas refeições na esplanada com vista para a piscina, no salão coberto ou à noite sob a iluminação especial do resort.',
    ambianceNote:
      'Todos os pratos exibem fotografias reais da nossa cozinha. Para valores actualizados, pratos do dia e disponibilidade, confirme o preço a partir do WhatsApp.',
    heroImageUrl: OFFICIAL_ASSETS.poolTerraceSunset,
    signatureDishImageUrl: OFFICIAL_ASSETS.dishCacusso,
    tablePreferences: [
      'Sem preferência',
      'Esplanada Junto à Piscina',
      'Área Coberta / Salão',
      'Zona Lounge Exterior',
    ],
    specialOccasions: [
      'Refeição Casual',
      'Aniversário',
      'Jantar Romântico',
      'Almoço / Reunião de Negócios',
      'Convívio Familiar',
      'Outra Ocasião',
    ],
    timeSlots: [
      '12:00',
      '13:00',
      '14:00',
      '15:00',
      '18:30',
      '19:30',
      '20:30',
      '21:30',
    ],
    menu: [
      {
        id: 'cacusso-terra',
        name: 'Cacusso Grelhado à Moda da Terra',
        category: 'Pratos da Terra & Peixe',
        description:
          'O prato da terra que não pode faltar: cacusso inteiro grelhado com gergelim, limão, batata-doce e salada fresca salteada.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishCacusso,
        imageAlt: 'Cacusso grelhado servido com batata-doce e legumes no Villa Valrosa',
        featured: true,
      },
      {
        id: 'peixe-piscina',
        name: 'Posta de Peixe Grelhado na Esplanada',
        category: 'Pratos da Terra & Peixe',
        description:
          'Peixe fresco grelhado servido com batatas douradas, couve salteada, azeite aromático e acompanhamento de vinho à escolha.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishFishPoolsideHiRes,
        imageAlt: 'Prato de peixe grelhado com batatas e taça de vinho tinto junto à piscina',
        featured: true,
      },
      {
        id: 'frango-completo',
        name: 'Frango Grelhado Completo Villa Valrosa',
        category: 'Carnes & Grelhados',
        description:
          'Servido na tábua com banana-pão frita, batatas fritas, couve refogada, farofa crocante, arroz solto e feijão preto.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishChickenComplete,
        imageAlt: 'Prato completo de frango grelhado com banana frita, batatas, arroz e feijão preto',
        featured: true,
      },
      {
        id: 'bife-completo',
        name: 'Bife Grelhado com Banana-Pão & Batata-Doce',
        category: 'Carnes & Grelhados',
        description:
          'Bifes tenros na chapa acompanhados de chips de batata-doce, banana-pão frita, couve salteada, farofa, arroz branco e feijão preto.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishSteakPlantain,
        imageAlt: 'Bife grelhado com batata-doce, banana frita, arroz e feijão preto',
      },
      {
        id: 'frango-panado',
        name: 'Frango Panado Crocante com Arroz de Feijão',
        category: 'Carnes & Grelhados',
        description:
          'Pedaços de frango dourados e crocantes servidos com arroz de feijão temperado com ervas e salada fresca de pepino, cebola e tomate.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishCrispyChickenBeans,
        imageAlt: 'Frango panado crocante servido com arroz de feijão e salada',
      },
      {
        id: 'prato-executivo',
        name: 'Refeição Completa / Take-Away',
        category: 'Pratos da Terra & Peixe',
        description:
          'Opção prática para desfrutar no local ou levar, com arroz branco, feijão preto, banana frita, farofa, couve e guarnição do dia.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishTakeawayBox,
        imageAlt: 'Refeição completa preparada para take-away com arroz, feijão e acompanhamentos',
      },
      {
        id: 'pizza-artesanal',
        name: 'Pizza Artesanal na Tábua',
        category: 'Pizzas & Burgers',
        description:
          'Massa artesanal dourada servida na esplanada junto à piscina, com queijo derretido, pimentos frescos e tomate.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishPizzaPoolside,
        imageAlt: 'Pizza artesanal servida na tábua junto à piscina do Villa Valrosa',
        featured: true,
      },
      {
        id: 'burger-nocturno',
        name: 'Hambúrguer Artesanal com Batatas Rústicas',
        category: 'Pizzas & Burgers',
        description:
          'Hambúrguer suculento em pão brioche tostado com molho especial da casa e chips de batata temperados com ervas.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.dishBurgerNight,
        imageAlt: 'Hambúrguer artesanal servido com batatas rústicas à noite',
      },
      {
        id: 'cocktail-sunset',
        name: 'Cocktails & Bebidas ao Pôr-do-Sol',
        category: 'Bebidas & Cocktails',
        description:
          'Selecção de cocktails refrescantes, vinhos e bebidas servidas à beira da piscina para acompanhar o fim de tarde.',
        priceLabel: WHATSAPP_PRICE_TEXT,
        imageUrl: OFFICIAL_ASSETS.poolCocktailSunset,
        imageAlt: 'Cocktail servido à beira da piscina ao pôr-do-sol no Villa Valrosa Resort',
      },
    ],
  },

  gallery: [
    {
      id: 'gal-oficial-1',
      title: 'Convite Oficial Villa Valrosa Resort',
      category: 'Identidade Oficial',
      caption: 'Material oficial do Villa Valrosa Resort — Zango 2, por trás das bombas Sonangol.',
      imageUrl: OFFICIAL_ASSETS.brandPoster,
      isOfficialAsset: true,
    },
    {
      id: 'gal-video-noite',
      title: 'Ambiente Nocturno & Piscina Iluminada',
      category: 'Vídeos',
      caption: 'Vídeo real da piscina iluminada e esplanada animada do Villa Valrosa Resort.',
      imageUrl: OFFICIAL_ASSETS.poolTerraceSunset,
      videoUrl: OFFICIAL_ASSETS.heroVideo,
      isOfficialAsset: true,
    },
    {
      id: 'gal-video-drone',
      title: 'Vista Aérea do Resort à Noite',
      category: 'Vídeos',
      caption: 'Imagens aéreas captadas sobre a piscina iluminada e zona de eventos.',
      imageUrl: OFFICIAL_ASSETS.poolSunsetCascade,
      videoUrl: OFFICIAL_ASSETS.droneVideoPool,
      isOfficialAsset: true,
    },
    {
      id: 'gal-piscina-sunset',
      title: 'Piscina & Cascata ao Pôr-do-Sol',
      category: 'Piscina & Lazer',
      caption: 'Piscina ampla com parede de pedra natural, cascata e espreguiçadeiras.',
      imageUrl: OFFICIAL_ASSETS.poolSunsetCascade,
    },
    {
      id: 'gal-esplanada',
      title: 'Esplanada Junto à Piscina',
      category: 'Restaurante & Gastronomia',
      caption: 'Área de refeições ao ar livre com guarda-sóis de palha e vista directa para a piscina.',
      imageUrl: OFFICIAL_ASSETS.poolTerraceSunset,
    },
    {
      id: 'gal-cocktail',
      title: 'Fim de Tarde à Beira da Piscina',
      category: 'Piscina & Lazer',
      caption: 'Cocktails servidos junto à água durante o pôr-do-sol em Zango 2.',
      imageUrl: OFFICIAL_ASSETS.poolCocktailSunset,
    },
    {
      id: 'gal-cacusso',
      title: 'Cacusso Grelhado da Casa',
      category: 'Restaurante & Gastronomia',
      caption: 'Prato tradicional preparado na nossa cozinha com acompanhamentos frescos.',
      imageUrl: OFFICIAL_ASSETS.dishCacusso,
    },
    {
      id: 'gal-peixe',
      title: 'Almoço de Peixe & Vinho na Esplanada',
      category: 'Restaurante & Gastronomia',
      caption: 'Peixe grelhado servido junto à cascata da piscina.',
      imageUrl: OFFICIAL_ASSETS.dishFishPoolsideHiRes,
    },
    {
      id: 'gal-pizza',
      title: 'Pizza Artesanal na Piscina',
      category: 'Restaurante & Gastronomia',
      caption: 'Pizza servida na tábua para partilhar em família ou entre amigos.',
      imageUrl: OFFICIAL_ASSETS.dishPizzaPoolside,
    },
    {
      id: 'gal-frango',
      title: 'Prato Completo de Frango Grelhado',
      category: 'Restaurante & Gastronomia',
      caption: 'Frango grelhado com banana-pão, batata, arroz, feijão preto e farofa.',
      imageUrl: OFFICIAL_ASSETS.dishChickenComplete,
    },
    {
      id: 'gal-evento-musica',
      title: 'Música ao Vivo à Beira da Piscina',
      category: 'Eventos & Noites',
      caption: 'Actuação ao vivo durante as noites especiais do Villa Valrosa Resort.',
      imageUrl: OFFICIAL_ASSETS.eventSingerPool,
    },
    {
      id: 'gal-evento-noite',
      title: 'Noites Culturais & Semba Yetu',
      category: 'Eventos & Noites',
      caption: 'Ambiente nocturno com iluminação cénica, palco e convívio.',
      imageUrl: OFFICIAL_ASSETS.eventLiveMusicStage,
    },
    {
      id: 'gal-evento-convidados',
      title: 'Recepção de Convidados no Painel Oficial',
      category: 'Eventos & Noites',
      caption: 'Registos de convidados no espaço de eventos Villa Valrosa Resort.',
      imageUrl: OFFICIAL_ASSETS.eventGroupLadies,
    },
    {
      id: 'gal-evento-mural',
      title: 'Paredes de Pedra & Decoração Natural',
      category: 'Piscina & Lazer',
      caption: 'Acabamentos rústicos em pedra natural nas áreas sociais do resort.',
      imageUrl: OFFICIAL_ASSETS.eventStoneWallGuest,
    },
  ],

  schedules: [
    {
      service: 'Recepção & Atendimento WhatsApp',
      hours: 'Confirmar horário actualizado pelo WhatsApp',
      note: 'Atendimento directo pelo +244 936 872 009',
      isProvisional: true,
    },
    {
      service: 'Check-in / Check-out Alojamento',
      hours: 'Confirmar horários na validação da reserva',
      note: 'Coordenado directamente com a recepção',
      isProvisional: true,
    },
    {
      service: 'Restaurante & Esplanada Villa Valrosa',
      hours: 'Almoços, tardes na piscina e jantares nocturnos',
      note: 'Recomendada reserva prévia de mesa pelo WhatsApp',
      isProvisional: true,
    },
    {
      service: 'Piscina & Eventos Culturais',
      hours: 'Programação semanal divulgada no Instagram e WhatsApp',
      note: 'Acompanhe novidades em @villavalrosa',
      isProvisional: true,
    },
  ],

  testimonials: [
    {
      id: 'test-1',
      author: 'Espaço reservado para avaliações oficiais',
      context: 'Integração futura Google Maps / Instagram @villavalrosa',
      quote:
        'O Villa Valrosa Resort destaca-se pela piscina ampla com cascata, gastronomia variada e noites musicais acolhedoras em Zango 2.',
      isProvisional: true,
    },
    {
      id: 'test-2',
      author: 'Experiência Gastronómica',
      context: 'Restaurante & Esplanada junto à piscina',
      quote:
        'Pratos tradicionais angolanos preparados no momento, pizzas na tábua e bebidas servidas ao pôr-do-sol.',
      isProvisional: true,
    },
    {
      id: 'test-3',
      author: 'Eventos & Convívios',
      context: 'Noites temáticas e celebrações privadas',
      quote:
        'Atendimento directo pelo WhatsApp para reserva de mesas, quartos e coordenação de ocasiões especiais.',
      isProvisional: true,
    },
  ],
};
