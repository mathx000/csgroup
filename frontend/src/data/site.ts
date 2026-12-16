// Dados centrais da empresa. Valores null = ainda por confirmar (não inventar).
export const siteConfig = {
  name: "CS Group",
  legalName: null as string | null, // Denominação social completa
  signature: "Construímos soluções. Edificamos confiança.", // do logótipo
  heroLine: "Projetos imobiliários conduzidos com rigor, confiança e visão de futuro.",
  description:
    "A CS Group acompanha projetos imobiliários com rigor, transparência e atenção ao detalhe em Portugal.",
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  // Mostra a faixa "versão de demonstração" no topo. Pôr false ao publicar com conteúdos reais.
  demoMode: true,
  contact: {
    email: "cs.group.lda@gmail.com",
    phone: "936 710 992",
    address: null as string | null,
    nif: null as string | null,
    licenseNumber: null as string | null, // alvará / licença de construção
  },
  social: {
    instagram: null as string | null,
    linkedin: null as string | null,
  },
};

export const nav = [
  { href: "/", label: "Início" },
  { href: "/empresa", label: "Empresa" },
  { href: "/contactos", label: "Contactos" },
] as const;
