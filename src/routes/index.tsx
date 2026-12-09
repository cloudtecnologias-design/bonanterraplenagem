import { createFileRoute } from "@tanstack/react-router";
import { useState } from "react";
import { Facebook, Instagram, Mail, MapPin, Menu, Phone, X, MessageCircle } from "lucide-react";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Terraplenagem em Caxias do Sul | Bonan Terraplenagem" },
      {
        name: "description",
        content:
          "Terraplenagem em Caxias do Sul/RS: escavação, aterro, drenagem, nivelamento, compactação e demolições. Mais de 40 anos de experiência. Peça um orçamento.",
      },
      { property: "og:title", content: "Terraplenagem em Caxias do Sul | Bonan Terraplenagem" },
      { property: "og:description", content: "Mais de 40 anos de experiência em escavação, aterro, drenagem, nivelamento, compactação e demolições em Caxias do Sul/RS." },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
      { property: "og:url", content: "https://bonanterraplenagem.com.br/" },
      { property: "og:site_name", content: "Bonan Terraplenagem" },
      { property: "og:locale", content: "pt_BR" },
      { property: "og:image", content: "https://bonanterraplenagem.com.br/images/bonanterraplenagem-caxiasdosul.jpg" },
      { property: "og:image:alt", content: "Máquinas da Bonan Terraplenagem em obra em Caxias do Sul" },
      { name: "twitter:title", content: "Bonan Terraplenagem | Caxias do Sul – RS" },
      { name: "twitter:description", content: "Mais de 40 anos de experiência em terraplenagem em Caxias do Sul/RS." },
      { name: "twitter:image", content: "https://bonanterraplenagem.com.br/images/bonanterraplenagem-caxiasdosul.jpg" },
    ],
    links: [{ rel: "canonical", href: "https://bonanterraplenagem.com.br/" }],
  }),
  component: Index,
});

const nav = [
  ["Início", "inicio"],
  ["História", "historia"],
  ["Serviços", "servicos"],
  ["Equipamentos", "equipamentos"],
  ["Galeria", "galeria"],
  ["Contato", "contato"],
] as const;

const servicos = [
  ["Escavação", "Retirada de solo de um dado terreno a fim de se atingir a profundidade necessária.", "bonan-terraplenagem-003"],
  ["Aterro", "Colocação de solo em um dado terreno a fim de se atingir a proporção necessária.", "aterro"],
  ["Drenagem", "Ato de escoar as águas de terrenos encharcados, por meio de tubos, canais e valas.", "drenagem"],
  ["Nivelamento", "Correção das ondulações ou fechamento dos buracos do solo.", "nivelamento"],
  ["Talude", "Plano que limita o aterro, garantindo sua estabilidade.", "talude-1"],
  ["Compactação", "Perda da porosidade do solo através do adensamento de suas partículas.", "talude"],
  ["Transporte", "Tanto a escavação como o aterro necessitam de caminhões caçamba para o transporte de terra, pedras, entre outros.", "transporte"],
  ["Demolições Mecanizadas", "Aplicação do rompedor hidráulico para remoção de camadas de rochas, material refratário, escórias e refugos de edifícios, fundações, demolições de pisos, vigas, colunas e lajes de concreto. Aplicação do pulverizador hidráulico para a trituração do concreto separando as ferragens.", "demolicoes"],
  ["Estradas e acessos", "Abertura de caminho mais ou menos largo ou plano para o trânsito de homens e veículos.", "estradas"],
  ["Sapatas para fundações", "Escavação de buracos destinados a acomodação das sapatas de fundações.", "sapatas"],
  ["Açudes e lagos", "Escavação destinada a represar água. Requer licenciamento ambiental.", "acudes"],
  ["Sub-leito, leito e base para piso", "Preparação do solo para o piso.", "sub-leito"],
  ["Serviços para agricultura", "Retirada de reboleiras para plantio. Remoção de tocos e raízes para utilização da área.", "agricultura"],
] as const;

const equipamentos = [
  ["Retroescavadeira 4x4", "7 toneladas"],
  ["Escavadeira Hidráulica", "17 toneladas"],
  ["Trator de Esteira", "19 toneladas"],
  ["Rolo Compactador", "11.500 toneladas"],
  ["Caminhão basculante", "6 m³"],
  ["Soquete vibratório (sapo)", "74 kg"],
  ["Rompedor hidráulico", "1.200 toneladas"],
  ["Pulverizador Hidráulico", "1 tonelada"],
  ["Cata pedra", "acoplado para trator"],
] as const;

const telefones = ["(54) 3229-2327", "(54) 99971-4650", "(54) 99684-7683"];
const tel = (t: string) => "tel:+55" + t.replace(/\D/g, "");
const FB = "https://www.facebook.com/Bonan-Terraplenagem-425885127505596/";
const IG = "https://www.instagram.com/bonanterraplenagem/";
const EMAIL = "bonan@bonanterraplenagem.com.br";
const ENDERECO = "Rua Renato Masiero, 67 - Jardim das Hortências, Caxias do Sul - RS, 95058-320";

const businessStructuredData = {
  "@context": "https://schema.org",
  "@type": "GeneralContractor",
  "@id": "https://bonanterraplenagem.com.br/#empresa",
  name: "Bonan Terraplenagem",
  url: "https://bonanterraplenagem.com.br/",
  image: "https://bonanterraplenagem.com.br/images/bonanterraplenagem-caxiasdosul.jpg",
  logo: "https://bonanterraplenagem.com.br/images/bonan-logo.jpg",
  description:
    "Empresa familiar de terraplenagem em Caxias do Sul/RS, com mais de 40 anos de experiência em escavação, aterro, drenagem, nivelamento, compactação, demolições mecanizadas e preparação de terrenos.",
  email: "bonan@bonanterraplenagem.com.br",
  telephone: "+55 54 3229-2327",
  address: {
    "@type": "PostalAddress",
    streetAddress: "Rua Renato Masiero, 67, Jardim das Hortências",
    addressLocality: "Caxias do Sul",
    addressRegion: "RS",
    postalCode: "95058-320",
    addressCountry: "BR",
  },
  areaServed: {
    "@type": "City",
    name: "Caxias do Sul",
  },
  sameAs: [
    "https://www.facebook.com/Bonan-Terraplenagem-425885127505596/",
    "https://www.instagram.com/bonanterraplenagem/",
  ],
  hasOfferCatalog: {
    "@type": "OfferCatalog",
    name: "Serviços de terraplenagem",
    itemListElement: servicos.map(([name, description]) => ({
      "@type": "Offer",
      itemOffered: { "@type": "Service", name, description },
    })),
  },
  knowsAbout: [
    "Terraplenagem",
    "Escavação",
    "Aterro",
    "Drenagem",
    "Nivelamento de terrenos",
    "Compactação de solo",
    "Demolições mecanizadas",
    "Abertura de estradas e acessos",
    "Açudes e lagos",
    "Preparação de sub-leito, leito e base para pisos",
  ],
};

function Index() {
  const [open, setOpen] = useState(false);
  return (
    <div className="font-sans text-foreground">
      <a href="#inicio" className="absolute left-4 top-4 z-[100] -translate-y-20 rounded-md bg-secondary px-4 py-2 font-semibold text-secondary-foreground shadow-lg transition-transform focus:translate-y-0 focus:outline-2 focus:outline-offset-2 focus:outline-secondary">Pular para o conteúdo</a>
      <script type="application/ld+json">{JSON.stringify(businessStructuredData)}</script>
      <div className="hidden bg-navy-deep text-sm text-primary-foreground/80 md:block">
        <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-6 py-2">
          <span className="flex items-center gap-2"><MapPin className="size-4 shrink-0 text-secondary" />Rua Renato Masiero, 67 - B: Jardim das Hortências · Caxias do Sul/RS</span>
          <div className="flex items-center gap-5">
            {telefones.map((t) => (
              <a key={t} href={tel(t)} className="hover:text-secondary">{t}</a>
            ))}
            <a href={FB} target="_blank" rel="noreferrer" aria-label="Facebook" className="hover:text-secondary"><Facebook className="size-4" /></a>
            <a href={IG} target="_blank" rel="noreferrer" aria-label="Instagram" className="hover:text-secondary"><Instagram className="size-4" /></a>
          </div>
        </div>
      </div>

      <header className="sticky top-0 z-40 border-b border-border bg-card/95 backdrop-blur">
        <div className="mx-auto flex max-w-7xl items-center justify-between px-6 py-2">
          <a href="#inicio"><img src="/images/bonan-logo.jpg" alt="Bonan Construções e Terraplenagens" width={256} height={147} className="h-14 w-auto" /></a>
          <nav className="hidden gap-7 lg:flex">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`} className="font-display text-lg font-semibold uppercase tracking-wide text-primary transition-colors hover:text-secondary-foreground hover:underline hover:decoration-secondary hover:decoration-4 hover:underline-offset-8">{l}</a>
            ))}
          </nav>
          <button className="lg:hidden" aria-label={open ? "Fechar menu" : "Abrir menu"} aria-expanded={open} aria-controls="mobile-navigation" onClick={() => setOpen(!open)}>
            {open ? <X className="size-7 text-primary" /> : <Menu className="size-7 text-primary" />}
          </button>
        </div>
        {open && (
          <nav id="mobile-navigation" aria-label="Navegação móvel" className="border-t border-border bg-card px-6 py-3 lg:hidden">
            {nav.map(([l, id]) => (
              <a key={id} href={`#${id}`} onClick={() => setOpen(false)} className="block py-2 font-display text-lg font-semibold uppercase text-primary">{l}</a>
            ))}
          </nav>
        )}
      </header>

      <section id="inicio" tabIndex={-1} className="relative isolate overflow-hidden bg-navy-deep">
        <img src="/images/bonanterraplenagem-caxiasdosul.jpg" alt="Máquinas da Bonan Terraplenagem em obra" fetchPriority="high" width={1280} height={720} className="absolute inset-0 -z-10 size-full object-cover opacity-45" />
        <div className="absolute inset-0 -z-10 bg-linear-to-r from-navy-deep via-navy-deep/80 to-transparent" />
        <div className="mx-auto max-w-7xl px-6 py-28 md:py-40">
          <p className="font-display text-lg font-bold uppercase tracking-[0.3em] text-secondary">Caxias do Sul · RS</p>
          <h1 className="mt-4 max-w-3xl font-display text-5xl font-extrabold uppercase leading-[0.95] text-primary-foreground md:text-7xl">Bonan Terraplenagem</h1>
          <p className="mt-6 max-w-xl text-lg text-primary-foreground/85">Empresa de terraplenagem em Caxias do Sul/RS, com mais de 40 anos de experiência. Realizamos escavação, aterro, drenagem, nivelamento, compactação de solo e demolições mecanizadas.</p>
          <div className="mt-10 flex flex-wrap gap-4">
            <a href="#contato" className="rounded-md bg-secondary px-7 py-3 font-display text-lg font-bold uppercase tracking-wide text-secondary-foreground transition hover:brightness-110">Solicite um orçamento</a>
            <a href="#servicos" className="rounded-md border-2 border-primary-foreground/40 px-7 py-3 font-display text-lg font-bold uppercase tracking-wide text-primary-foreground transition hover:border-secondary hover:text-secondary">Nossos serviços</a>
          </div>
        </div>
        <div className="h-3 bg-[repeating-linear-gradient(-45deg,var(--secondary)_0_18px,var(--navy-deep)_18px_36px)]" />
      </section>

      <section id="historia" className="mx-auto grid max-w-7xl gap-12 px-6 py-24 md:grid-cols-2 md:items-center">
        <div>
          <SectionTitle kicker="Quem somos">História</SectionTitle>
          <div className="mt-6 space-y-4 text-lg leading-relaxed text-muted-foreground">
            <p>Com mais de 40 anos de experiência, iniciou as atividades na construção e, ao longo do tempo, percebeu-se a necessidade dos clientes pelos serviços de terraplenagens.</p>
            <p>Com a crescente demanda por esses serviços, a empresa começa a investir em máquinas e passa a atuar não mais no ramo da construção e sim, de terraplenagens, que é a sua atividade atualmente.</p>
            <p>Empresa familiar que procura estar atenta às necessidades dos clientes, prestando serviços com responsabilidade e produtividade. Equipe com ampla experiência e conhecimentos necessários para a confiança e a qualidade dos serviços prestados.</p>
          </div>
        </div>
        <div className="relative">
          <img src="/images/galeria-2.jpg" alt="Escavadeira em obra" loading="lazy" className="aspect-4/3 w-full rounded-lg object-cover shadow-2xl" />
          <div className="absolute -bottom-6 -left-6 rounded-lg bg-secondary px-6 py-4 shadow-xl">
            <p className="font-display text-5xl font-extrabold text-secondary-foreground">40+</p>
            <p className="font-display text-sm font-bold uppercase tracking-wider text-secondary-foreground">anos de experiência</p>
          </div>
        </div>
      </section>

      <section id="servicos" className="bg-muted py-24">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle kicker="O que fazemos">Serviços de terraplenagem</SectionTitle>
          <div className="mt-12 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
            {servicos.map(([t, d, img]) => (
              <article key={t} className="group overflow-hidden rounded-lg bg-card shadow-sm transition hover:-translate-y-1 hover:shadow-xl">
                <div className="overflow-hidden">
                  <img src={`/images/${img}.jpg`} alt={t} loading="lazy" width={198} height={149} className="aspect-4/3 w-full object-cover transition duration-500 group-hover:scale-105" />
                </div>
                <div className="border-t-4 border-secondary p-5">
                  <h3 className="font-display text-xl font-bold uppercase text-primary">{t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-muted-foreground">{d}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section id="equipamentos" className="bg-primary py-24 text-primary-foreground">
        <div className="mx-auto max-w-7xl px-6">
          <SectionTitle kicker="Frota própria" light>Equipamentos</SectionTitle>
          <p className="mt-4 font-display text-xl uppercase tracking-wide text-primary-foreground/70">Máquinas:</p>
          <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {equipamentos.map(([n, c], i) => (
              <div key={n} className="flex items-center gap-4 rounded-lg border border-primary-foreground/15 bg-navy-deep/50 p-5">
                <span className="font-display text-3xl font-extrabold text-secondary">{String(i + 1).padStart(2, "0")}</span>
                <div className="min-w-0">
                  <p className="font-display text-xl font-bold uppercase">{n}</p>
                  <p className="text-primary-foreground/70">{c}</p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section id="galeria" className="mx-auto max-w-7xl px-6 py-24">
        <SectionTitle kicker="Nossas obras">Galeria</SectionTitle>
        <div className="mt-12 grid grid-cols-2 gap-4 md:grid-cols-4">
          {[1, 2, 3, 4, 5, 6, 7, 8].map((n) => (
            <div key={n} className="group overflow-hidden rounded-lg">
              <img src={`/images/galeria-${n}.jpg`} alt={`Obra Bonan Terraplenagem ${n}`} loading="lazy" className="aspect-4/3 w-full object-cover transition duration-500 group-hover:animate-pulse" />
            </div>
          ))}
        </div>
      </section>

      <section id="contato" className="bg-muted py-24">
        <div className="mx-auto grid max-w-7xl gap-12 px-6 lg:grid-cols-2">
          <div>
            <SectionTitle kicker="Venha nos visitar">Contato</SectionTitle>
            <ul className="mt-8 space-y-6 text-lg">
              <li className="flex gap-4"><MapPin className="mt-1 size-6 shrink-0 text-primary" /><span><strong className="font-display text-xl uppercase text-primary">Bonan Terraplenagem</strong><br />Rua Renato Masiero, 67 - Bairro: Jardim das Hortências<br />CEP: 95.058-320 - Caxias do Sul/RS</span></li>
              <li className="flex gap-4"><Mail className="mt-1 size-6 shrink-0 text-primary" /><a href={`mailto:${EMAIL}`} className="break-all hover:text-primary hover:underline">{EMAIL}</a></li>
              <li className="flex gap-4"><Phone className="mt-1 size-6 shrink-0 text-primary" /><span className="flex flex-col">{telefones.map((t) => <a key={t} href={tel(t)} className="hover:text-primary hover:underline">{t}</a>)}</span></li>
            </ul>
            <div className="mt-8 flex flex-wrap gap-3">
              <a href="https://wa.me/5554999714650" target="_blank" rel="noreferrer" className="inline-flex items-center gap-2 rounded-md bg-secondary px-6 py-3 font-display text-lg font-bold uppercase text-secondary-foreground hover:brightness-110"><MessageCircle className="size-5" />WhatsApp</a>
              <a href={FB} target="_blank" rel="noreferrer" aria-label="Facebook" className="inline-flex items-center rounded-md bg-primary p-3 text-primary-foreground hover:brightness-125"><Facebook className="size-6" /></a>
              <a href={IG} target="_blank" rel="noreferrer" aria-label="Instagram" className="inline-flex items-center rounded-md bg-primary p-3 text-primary-foreground hover:brightness-125"><Instagram className="size-6" /></a>
            </div>
          </div>
          <iframe title="Mapa Bonan Terraplenagem" src={`https://maps.google.com/maps?q=${encodeURIComponent(ENDERECO)}&output=embed`} loading="lazy" className="min-h-80 w-full rounded-lg border-0 shadow-lg" />
        </div>
      </section>

      <footer className="bg-navy-deep py-10 text-primary-foreground/70">
        <div className="mx-auto flex max-w-7xl flex-col items-center justify-between gap-4 px-6 text-sm md:flex-row">
          <p>Bonan Terraplenagem</p>
          <p><a href="https://www.vipart.com.br" target="_blank" rel="noopener noreferrer" className="transition-colors hover:text-secondary">Vip Art © 2026 Todos os direitos reservados.</a></p>
          <nav className="flex flex-wrap justify-center gap-5">
            {nav.slice(1).map(([l, id]) => <a key={id} href={`#${id}`} className="uppercase hover:text-secondary">{l}</a>)}
          </nav>
        </div>
      </footer>
    </div>
  );
}

function SectionTitle({ kicker, children, light }: { kicker: string; children: string; light?: boolean }) {
  return (
    <div>
      <p className={`font-display text-base font-bold uppercase tracking-[0.3em] ${light ? "text-secondary" : "text-muted-foreground"}`}>{kicker}</p>
      <h2 className={`mt-2 font-display text-4xl font-extrabold uppercase md:text-5xl ${light ? "text-primary-foreground" : "text-primary"}`}>{children}</h2>
      <div className="mt-4 h-1.5 w-20 bg-secondary" />
    </div>
  );
}
