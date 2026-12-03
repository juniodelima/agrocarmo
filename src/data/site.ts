// ============================================================
//  DADOS CENTRAIS DA AGROCARMO
//  Tudo o que aparece no site (e no schema do Google) sai daqui.
//  Itens marcados com  CONFIRMAR  precisam ser revisados pelo dono.
// ============================================================

export const SITE = {
  nome: "AgroCarmo",
  nomeCompleto: "AgroCarmo Agropecuária e Pet",
  slogan: "Agropecuária e Pet",
  // CONFIRMAR: domínio definitivo. Trocar aqui E no astro.config.mjs (campo site).
  url: "https://agrocarmo.com.br",
  whatsapp: "5561999655654",
  telefoneExibicao: "(61) 99965-5654",
  telefoneSchema: "+55-61-99965-5654",
  instagram: "agro_carmo",
  // CONFIRMAR: e-mail de contato (deixe "" para não exibir)
  email: "",
  endereco: {
    linha1: "EQNP 11/7, Quadra P Norte, Bloco G, Loja 6",
    bairro: "Sol Nascente / Pôr do Sol",
    regiao: "Ceilândia",
    cidade: "Brasília",
    uf: "DF",
    cep: "72240-547",
  },
  geo: { lat: -15.82417845, lng: -48.1099776 },
  mapsLink: "https://maps.app.goo.gl/SUywy7UQYpmY4ADa6",
  mapsEmbed:
    "https://www.google.com/maps?q=Agro+Carmo+Agropecu%C3%A1ria+e+Petshop,+EQNP+11/7,+Ceil%C3%A2ndia,+Bras%C3%ADlia+-+DF&z=17&output=embed",
  // CONFIRMAR: horário real de funcionamento (aparece no site e no Google)
  horarios: [
    { dias: "Segunda a sábado", abre: "08:00", fecha: "19:00", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
    { dias: "Domingo", abre: "08:00", fecha: "12:00", schema: ["Sunday"] },
  ],
  areaAtendida: [
    "Ceilândia",
    "Sol Nascente",
    "Pôr do Sol",
    "Ceilândia Norte",
    "P Norte",
    "Setor O",
    "Taguatinga",
    "Samambaia",
  ],
};

export const waLink = (msg = "Olá! Acessei o site da AgroCarmo e gostaria de atendimento.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const enderecoCompleto = `${SITE.endereco.linha1}, ${SITE.endereco.bairro}, ${SITE.endereco.regiao}, ${SITE.endereco.cidade}/${SITE.endereco.uf}, CEP ${SITE.endereco.cep}`;

export const NAV = [
  { href: "/", label: "Início" },
  { href: "/banho-e-tosa/", label: "Banho e Tosa" },
  { href: "/taxi-dog/", label: "Táxi Dog" },
  { href: "/pet-shop/", label: "Pet Shop" },
  { href: "/agropecuaria/", label: "Agropecuária" },
  { href: "/blog/", label: "Blog" },
  { href: "/sobre/", label: "Sobre" },
  { href: "/contato/", label: "Contato" },
];

export type Servico = {
  slug: string;
  href: string;
  titulo: string;
  curto: string;
  descricao: string;
  icone: string;
  imagem: string;
  alt: string;
  itens: string[];
};

export const SERVICOS: Servico[] = [
  {
    slug: "banho-e-tosa",
    href: "/banho-e-tosa/",
    titulo: "Banho e Tosa",
    curto: "Banho completo, tosa higiênica, na máquina ou na tesoura, com carinho e paciência.",
    descricao:
      "Seu pet volta para casa cheiroso, macio e feliz. Usamos produtos próprios para cada tipo de pelo e respeitamos o tempo de cada animal.",
    icone: "scissors",
    imagem: "yorkshire-tosa-lacinho-agrocarmo",
    alt: "Yorkshire de lacinho depois do banho e tosa na AgroCarmo",
    itens: ["Banho com secagem", "Tosa higiênica", "Tosa na máquina e na tesoura", "Hidratação de pelos", "Corte de unhas e limpeza de ouvidos", "Laço ou bandana de presente"],
  },
  {
    slug: "taxi-dog",
    href: "/taxi-dog/",
    titulo: "Táxi Dog",
    curto: "Buscamos e levamos seu pet em casa, com segurança, na região de Ceilândia.",
    descricao:
      "Sem tempo para levar o pet? A gente busca, cuida e devolve em casa, cheiroso. Transporte seguro e combinado pelo WhatsApp.",
    icone: "car",
    imagem: "samoieda-banho-e-tosa-ceilandia",
    alt: "Cão samoieda de gravatinha pronto para voltar para casa no táxi dog",
    itens: ["Busca e entrega em casa", "Transporte seguro", "Horário combinado", "Atende Ceilândia e região"],
  },
  {
    slug: "pet-shop",
    href: "/pet-shop/",
    titulo: "Pet Shop",
    curto: "Rações, petiscos, acessórios, roupinhas, caminhas e higiene para cães e gatos.",
    descricao:
      "Tudo para o dia a dia do seu cão ou gato, das melhores marcas de ração aos acessórios que deixam a rotina mais gostosa.",
    icone: "bag",
    imagem: "acessorios-pet-shop-ceilandia",
    alt: "Prateleiras de caminhas, roupinhas e acessórios no pet shop AgroCarmo em Ceilândia",
    itens: ["Rações para cães e gatos", "Petiscos e sachês", "Caminhas e roupinhas", "Coleiras, guias e brinquedos", "Areia e higiene", "Antipulgas e vermífugos"],
  },
  {
    slug: "agropecuaria",
    href: "/agropecuaria/",
    titulo: "Agropecuária",
    curto: "Rações para aves e animais de criação, jardinagem, mangueiras e artigos de chácara.",
    descricao:
      "Para quem cria galinhas, cuida da chácara ou do quintal: produtos de agropecuária com preço justo, perto de você.",
    icone: "sprout",
    imagem: "fachada-agrocarmo-sol-nascente-ceilandia",
    alt: "Fachada da AgroCarmo Agropecuária e Pet no Sol Nascente, Ceilândia",
    itens: ["Rações para aves e criação", "Milho e grãos", "Jardinagem e sementes", "Mangueiras e ferramentas", "Produtos veterinários de uso comum", "Artigos para chácara"],
  },
];

export const FAQ_GERAL = [
  {
    p: "Onde fica a AgroCarmo?",
    r: `A AgroCarmo fica em ${enderecoCompleto}. É fácil de achar: a fachada preta e dourada fica de frente para a rua, com estacionamento na porta.`,
  },
  {
    p: "Precisa agendar o banho e tosa?",
    r: "Recomendamos agendar pelo WhatsApp (61) 99965-5654. Assim garantimos o horário do seu pet sem espera e já combinamos o tipo de tosa.",
  },
  {
    p: "Vocês buscam o pet em casa?",
    r: "Sim. Temos táxi dog: buscamos o pet em casa, fazemos o banho ou a tosa e devolvemos. Atendemos Ceilândia, Sol Nascente, Pôr do Sol e região.",
  },
  {
    p: "A AgroCarmo vende ração para galinhas e animais de criação?",
    r: "Sim. Além do pet shop, somos agropecuária: trabalhamos com rações para aves e animais de criação, milho, artigos de jardinagem e de chácara.",
  },
  {
    p: "Quais formas de pagamento vocês aceitam?",
    r: "Aceitamos Pix, dinheiro e cartões de débito e crédito.",
  },
];
