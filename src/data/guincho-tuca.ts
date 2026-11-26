import reboque from "@/assets/megatron-reboque.jpg";

const WHATSAPP_MESSAGE =
  "Oi! Encontrei o Guincho Tuca pelo site e preciso de um reboque. Pode me ajudar?";

export const COMPANY = {
  name: "Guincho Tuca",
  phoneDisplay: "(47) 98473-4267",
  phoneHref: "tel:+5547984734267",
  whatsappHref: `https://wa.me/5547984734267?text=${encodeURIComponent(WHATSAPP_MESSAGE)}`,
  address: "Rua Victor Zaguini, 453 - Dom Bosco, Itajaí - SC, 88307-080",
  addressShort: "Rua Victor Zaguini, 453 • Dom Bosco, Itajaí - SC • 88307-080",
  region: "Itajaí - SC",
  hours: "Aberto 24 horas",
  rating: "5,0",
  reviewCount: 5,
  googleMapsDirectionsUrl:
    "https://www.google.com/maps/search/?api=1&query=Rua+Victor+Zaguini+453+Dom+Bosco+Itaja%C3%AD+SC+88307-080",
  googleReviewsUrl:
    "https://www.google.com/maps/search/?api=1&query=Guincho+Tuca+Rua+Victor+Zaguini+453+Itaja%C3%AD+SC",
} as const;

export const NAV_ITEMS = [
  { label: "Início", href: "#inicio" },
  { label: "Sobre Nós", href: "#sobre" },
  { label: "Serviços", href: "#servicos" },
  { label: "Avaliações", href: "#avaliacoes" },
  { label: "Contato", href: "#contato" },
] as const;

export const HERO_SERVICES = [
  {
    id: "guincho-24h",
    title: "Guincho 24 horas",
    description: "Pode chamar a qualquer hora, todos os dias.",
    icon: "truck" as const,
  },
  {
    id: "reboque-carros",
    title: "Reboque de carros",
    description: "Seu carro precisa ser levado? Fale com o Tuca.",
    icon: "carFront" as const,
  },
  {
    id: "atendimento-itajai",
    title: "Em Itajaí",
    description: "Base no bairro Dom Bosco. Consulte seu atendimento.",
    icon: "mapPin" as const,
  },
];

export const SPECIALIZED_SERVICES = [
  {
    id: "reboque-carros",
    title: "REBOQUE DE CARROS",
    description:
      "Se o carro não consegue seguir viagem, o Guincho Tuca está disponível 24 horas para ajudar com o reboque. Chame pelo WhatsApp, conte o que aconteceu e informe onde você está.",
    image: reboque,
    alt: "Guincho plataforma transportando um carro",
  },
];

export const REVIEWS = [
  {
    author: "Rafael Bastos",
    text: "Super educado, atendimento rápido. Fui socorrido na hora e com preço muito justo. Recomendo demais.",
  },
  {
    author: "Nelson Santiago",
    text: "Atendimento padrão de qualidade, operador do guincho atencioso e muito educado!!! Sempre que preciso requisito os serviços do Tuca e sempre sou surpreendido positivamente!!!!",
  },
  {
    author: "Hellen Vieira",
    text: "Atendimento ótimo, super rápido!!",
  },
  {
    author: "Marcos Felipe Costa",
    text: "Parabéns pelo excelente trabalho",
    detail: "Reboque de carros • Ótimo preço",
  },
  {
    author: "Thiago Rodrigues",
    text: "Ótimo preço",
    detail: "Serviço: reboque de carros",
  },
];

export const FAQ_ITEMS = [
  {
    question: "O Guincho Tuca atende 24 horas?",
    answer:
      "Sim. O atendimento funciona 24 horas, todos os dias. Ligue ou mande uma mensagem pelo WhatsApp para explicar o que aconteceu.",
  },
  {
    question: "Como peço um reboque?",
    answer:
      "Ligue para (47) 98473-4267 ou chame no WhatsApp. Se puder, já envie sua localização, conte o que aconteceu e informe para onde o carro precisa ir.",
  },
  {
    question: "Onde fica o Guincho Tuca?",
    answer:
      "Na Rua Victor Zaguini, 453, no bairro Dom Bosco, em Itajaí - SC.",
  },
  {
    question: "Qual é o valor do reboque?",
    answer:
      "O valor depende do atendimento. Entre em contato, informe sua localização e destino para consultar o preço antes de confirmar.",
  },
  {
    question: "Quais formas de pagamento são aceitas?",
    answer:
      "O Guincho Tuca aceita cartões de crédito e débito, além de pagamentos por aproximação via dispositivo móvel.",
  },
];
