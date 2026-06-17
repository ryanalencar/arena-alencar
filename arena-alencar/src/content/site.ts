export const contact = {
  whatsappUrl: "https://wa.me/5500000000000?text=Ol%C3%A1%2C%20quero%20consultar%20hor%C3%A1rios%20da%20Arena%20Alencar",
  instagramUrl: "https://www.instagram.com/arenaalencar",
  address: "Sucatinga, Beberibe - CE, 62840-000",
  mapUrl: "https://www.google.com/maps/search/?api=1&query=Sucatinga%2C%20Beberibe%20CE%2062840-000"
} as const;

export const navItems = [
  { label: "Aluguel", href: "#aluguel" },
  { label: "Fotos", href: "#fotos" },
  { label: "Estrutura", href: "#estrutura" },
  { label: "Esportes", href: "#esportes" },
  { label: "Localizacao", href: "#localizacao" },
  { label: "Contato", href: "#contato" }
] as const;

export const rentalOptions = [
  {
    title: "Aluguel por hora",
    description: "Reserve a quadra conforme sua rotina e consulte os horarios disponiveis pelo WhatsApp.",
    highlight: "Avulso"
  },
  {
    title: "Pacotes",
    description: "Ideal para grupos, treinos recorrentes e quem quer manter a semana ativa na areia.",
    highlight: "Grupos"
  },
  {
    title: "Day use",
    description: "Uma opcao para aproveitar a Arena Alencar por mais tempo com amigos e familia.",
    highlight: "Experiencia"
  }
] as const;

export const galleryImages = [
  {
    src: "",
    alt: "Jogadores em partida de Beach Tennis na Arena Alencar em Sucatinga",
    label: "Beach Tennis"
  },
  {
    src: "",
    alt: "Grupo jogando em quadra de areia na Arena Alencar em Beberibe",
    label: "Jogo entre amigos"
  },
  {
    src: "",
    alt: "Quadra de areia iluminada para jogo noturno na Arena Alencar",
    label: "Noite na arena"
  }
] as const;

export const infrastructureItems = [
  "Estacionamento",
  "Iluminacao noturna",
  "Bola",
  "Rede",
  "Marcacoes"
] as const;

export const sports = [
  {
    title: "Beach Tennis",
    description: "Jogue Beach Tennis em Sucatinga com estrutura pronta para partidas avulsas, grupos e treinos na areia."
  },
  {
    title: "Volei de Praia",
    description: "A Arena Alencar recebe quem procura Volei de Praia em Beberibe com rede, bola e marcacoes preparadas."
  },
  {
    title: "Futevolei",
    description: "Reserve sua quadra de areia para Futevolei em Sucatinga e consulte pacotes para jogar com frequencia."
  }
] as const;
