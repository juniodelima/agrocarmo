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
  url: "https://www.agrocarmo.com.br",
  whatsapp: "5561999655654",
  telefoneExibicao: "(61) 99965-5654",
  telefoneSchema: "+55-61-99965-5654",
  instagram: "agro_carmo",
  instagramUrl: "https://www.instagram.com/agro_carmo/",
  // CONFIRMAR: e-mail de contato (deixe "" para não exibir)
  email: "",
  endereco: {
    linha1: "EQNP 11/7, Quadra P Norte, Bloco G, Loja 6",
    linhaCurta: "EQNP 11/7, Bloco G, Loja 6",
    bairro: "Ceilândia Norte",
    cidade: "Brasília",
    uf: "DF",
    cep: "72240-547",
  },
  geo: { lat: -15.82417845, lng: -48.1099776 },
  coordenadas: "15°49'27\"S  48°06'36\"W",
  mapsLink: "https://maps.app.goo.gl/SUywy7UQYpmY4ADa6",
  mapsEmbed:
    "https://www.google.com/maps?q=Agro+Carmo+Agropecu%C3%A1ria+e+Petshop,+EQNP+11/7,+Ceil%C3%A2ndia,+Bras%C3%ADlia+-+DF&z=17&output=embed",
  // Horário confirmado pelo dono: seg a sáb 8h às 20h, domingo fechado
  horarios: [
    { dias: "Segunda a sábado", abre: "08:00", fecha: "20:00", schema: ["Monday", "Tuesday", "Wednesday", "Thursday", "Friday", "Saturday"] },
  ],
  fechado: "Domingo: fechado",
  areaAtendida: ["Ceilândia Norte", "Ceilândia Centro", "Ceilândia Sul", "P Norte", "P Sul", "Setor O", "Expansão do Setor O", "Taguatinga"],
};

export const ANIMAIS = ["Cães", "Gatos", "Peixes", "Papagaios", "Pássaros", "Cavalos", "Animais de criação"];

export const waLink = (msg = "Olá! Acessei o site da AgroCarmo e gostaria de atendimento.") =>
  `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(msg)}`;

export const enderecoCompleto = `${SITE.endereco.linha1}, ${SITE.endereco.bairro}, ${SITE.endereco.cidade}/${SITE.endereco.uf}, CEP ${SITE.endereco.cep}`;

export const NAV = [
  { href: "/", label: "Início" },
  { href: "/banho-e-tosa/", label: "Banho e Tosa" },
  { href: "/pet-shop/", label: "Pet Shop" },
  { href: "/aquarismo/", label: "Aquarismo" },
  { href: "/aves-e-papagaios/", label: "Aves" },
  { href: "/agropecuaria/", label: "Agropecuária" },
  { href: "/pesca/", label: "Pesca" },
  { href: "/blog/", label: "Blog" },
  { href: "/contato/", label: "Contato" },
];

export type Servico = {
  slug: string;
  href: string;
  titulo: string;
  curto: string;
  icone: string;
  imagem?: string;
  alt: string;
};

export const SERVICOS: Servico[] = [
  {
    slug: "banho-e-tosa",
    href: "/banho-e-tosa/",
    titulo: "Banho e Tosa",
    curto: "Banho completo, tosa higiênica, na máquina, na tesoura e por raça.",
    icone: "scissors",
    imagem: "yorkshire-tosa-lacinho-agrocarmo",
    alt: "Yorkshire de lacinho depois do banho e tosa na AgroCarmo",
  },
  {
    slug: "pet-shop",
    href: "/pet-shop/",
    titulo: "Pet Shop",
    curto: "Rações, petiscos, caminhas, roupinhas, coleiras e higiene para cães e gatos.",
    icone: "bag",
    imagem: "acessorios-pet-shop-ceilandia",
    alt: "Prateleiras de caminhas, roupinhas e acessórios no pet shop AgroCarmo",
  },
  {
    slug: "aquarismo",
    href: "/aquarismo/",
    titulo: "Aquarismo",
    curto: "Peixes ornamentais, rações, filtros, bombas, plantas e produtos de manutenção.",
    icone: "fish",
    imagem: "aquario-kinguios-agrocarmo",
    alt: "Aquário com kinguios na seção de aquarismo da AgroCarmo",
  },
  {
    slug: "aves-e-papagaios",
    href: "/aves-e-papagaios/",
    titulo: "Aves e Papagaios",
    curto: "Rações, sementes e acessórios para papagaios, calopsitas, periquitos e pássaros.",
    icone: "bird",
    imagem: "periquitos-aves-agrocarmo-ceilandia",
    alt: "Dois periquitos verdes no poleiro na AgroCarmo, Ceilândia Norte",
  },
  {
    slug: "agropecuaria",
    href: "/agropecuaria/",
    titulo: "Agropecuária",
    curto: "Rações para animais de criação, jardinagem, mangueiras e ferramentas.",
    icone: "sprout",
    imagem: "racoes-pet-shop-ceilandia",
    alt: "Corredor de rações na AgroCarmo em Ceilândia Norte",
  },
  {
    slug: "pesca",
    href: "/pesca/",
    titulo: "Pesca",
    curto: "Linhas, anzóis, chumbadas, boias, iscas e acessórios para pescaria em rio, lago e pesqueiro.",
    icone: "hook",
    alt: "Artigos de pesca na AgroCarmo em Ceilândia Norte",
  },
];

export const FAQ_GERAL = [
  {
    p: "Onde fica a AgroCarmo?",
    r: `A AgroCarmo fica em ${enderecoCompleto}. A fachada é preta e dourada, de frente para a rua.`,
  },
  {
    p: "Precisa agendar o banho e tosa?",
    r: "Recomendamos agendar pelo WhatsApp (61) 99965-5654. Assim garantimos o horário do seu pet sem espera e já combinamos o tipo de tosa.",
  },
  {
    p: "A AgroCarmo tem seção de aquarismo?",
    r: "Sim. Temos peixes ornamentais, rações para cada espécie, filtros, bombas, plantas, decorações e produtos para manter a água do aquário cristalina.",
  },
  {
    p: "Vocês vendem produtos para papagaios e pássaros?",
    r: "Sim. Trabalhamos com rações, misturas de sementes e acessórios para papagaios, calopsitas, periquitos, canários e outras aves.",
  },
  {
    p: "A AgroCarmo vende artigos de pesca?",
    r: "Sim. Temos linhas, anzóis, chumbadas, boias, iscas e acessórios para pescaria. Consulte pelo WhatsApp os modelos disponíveis antes de vir.",
  },
  {
    p: "Quais formas de pagamento vocês aceitam?",
    r: "Aceitamos Pix, dinheiro e cartões de débito e crédito.",
  },
];
