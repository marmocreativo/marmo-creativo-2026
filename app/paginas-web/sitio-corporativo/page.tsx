import { Award, Building2, Clock, Code2, Palette, Rocket, Search, ShieldCheck } from "lucide-react";
import { ServicePage, type ServicePageConfig } from "@/components/site/service-page";

export const metadata = {
  title: "Sitio Corporativo a la Medida para tu Empresa | Marmo Creativo",
  description:
    "Un sitio diseñado desde cero para tu empresa: varias secciones, diseño original y 3 meses de soporte. Desde $7,000 MXN, entrega en 3-4 semanas.",
  keywords: [
    "sitio corporativo para empresas México",
    "página web para empresa",
    "desarrollo web corporativo CDMX",
    "sitio web institucional profesional",
    "página web empresarial Next.js",
  ],
  openGraph: {
    title: "Sitio Corporativo a la Medida para tu Empresa | Marmo Creativo",
    description:
      "Un sitio diseñado desde cero para tu empresa: varias secciones, diseño original y 3 meses de soporte.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-web.jpg",
        width: 1200,
        height: 630,
        alt: "Sitio Corporativo a la Medida para tu Empresa - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitio Corporativo a la Medida para tu Empresa",
    description:
      "Estructura sólida, varias secciones, presencia digital seria. Desde $7,000 MXN.",
  },
  alternates: {
    canonical: "/paginas-web/sitio-corporativo",
  },
};

const config: ServicePageConfig = {
  portafolio: "sitio-corporativo",
  heroBg: "/images/corporativo_bg.jpg",
  eyebrow: "Para empresas que ya crecieron y su página no",
  title: "Un sitio diseñado desde cero para tu empresa",
  intro:
    "Cuando tu empresa ya tiene años, clientes y equipo, una página de una sola sección se queda corta. Diseñamos un sitio original, con varias secciones, que explica bien lo que haces y por qué confiar en ti.",
  bullets: [
    "Diseño original, no una estructura prediseñada",
    "3-4 semanas de entrega, con 3 meses de soporte incluido",
  ],
  card: {
    title: "Sitio Corporativo para tu empresa",
    subtitle: "Diseñado desde cero, con varias secciones",
    priceLabel: "Desde",
    price: "$7,000 MXN",
    note: "No incluye dominio ni hosting · Incluye 3 meses de soporte",
    cta: "Quiero mi Sitio Corporativo",
    waText: "Hola, quisiera un sitio corporativo",
  },
  why: {
    title: "Tu empresa creció. Tu página no.",
    text: "Una sola sección no alcanza para explicar servicios, equipo, trayectoria y casos. Un sitio a la medida ordena todo eso para que tu cliente encuentre lo que busca y te escriba.",
    stats: [
      { value: "5+", title: "Secciones a medida", description: "Inicio, nosotros, servicios, equipo, contacto y más" },
      { value: "3-4", title: "Semanas de entrega", description: "Ves y apruebas el diseño antes de que programemos una sola línea" },
    ],
  },
  process: {
    title: "Cómo trabajamos tu sitio",
    subtitle: "3-4 semanas. Primero apruebas el diseño; después lo construimos.",
    steps: [
      { title: "Análisis de tu empresa y estructura de contenido", day: "Semana 1", icon: Search },
      { title: "Arquitectura del sitio y diseño visual", day: "Semana 1-2", icon: Palette },
      { title: "Desarrollo de todas las secciones", day: "Semana 2-3", icon: Code2 },
      { title: "Revisión, ajustes y entrega final", day: "Semana 4", icon: Rocket },
    ],
  },
  cases: {
    title: "Algunos sitios que hemos hecho",
    text: "Entra a cualquiera y navégalo: están en línea.",
    items: [
      { image: "/images/corporativo/reikitamashi.png", tag: "Holísticos", title: "Reiki Tamashi", description: "Un sitio con varias secciones que organiza servicios, equipo y contacto sin perder claridad", url: "https://reikitamashi.com" },
      { image: "/images/corporativo/geneticlab.png", tag: "Laboratorios y medicina", title: "Geneticlab", description: "Laboratorio de diagnóstico molecular oncológico fundado en 2019, con más de 5,300 pruebas procesadas para médicos oncólogos, instituciones clínicas y laboratorios de referencia en México.", url: "https://geneticlab.mx" },
    ],
  },
  includes: {
    title: "Lo que incluye tu inversión",
    subtitle: "Desde $7,000 MXN · No incluye dominio ni hosting",
    items: [
      { icon: Building2, title: "Las secciones que tu empresa necesita", description: "Nosotros, servicios, equipo, casos, contacto y lo que haga falta" },
      { icon: ShieldCheck, title: "Diseño que se ve del tamaño de tu empresa", description: "Original, pensado para tu marca y tu cliente" },
      { icon: Clock, title: "Entrega en 3-4 semanas", description: "Con el diseño aprobado por ti antes de programar" },
      { icon: Award, title: "3 meses de soporte después de la entrega", description: "Ajustes y acompañamiento incluidos sin costo extra" },
    ],
  },
  cta: {
    title: "Platiquemos de tu empresa",
    text: "Mándanos qué hace tu empresa y qué te gustaría que tuviera tu sitio. Te respondemos con propuesta y plazo.",
    priceLabel: "Inversión desde",
    price: "$7,000 MXN",
  },
};

export default function Page() {
  return <ServicePage c={config} />;
}
