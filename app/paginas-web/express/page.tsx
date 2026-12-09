import { Award, Clock, Code2, Globe, MapPin, MessageCircle, Palette, Rocket, Search, ShieldCheck } from "lucide-react";
import { ServicePage, type ServicePageConfig } from "@/components/site/service-page";

const TITULO = "Página Web Express en 72 Horas por $3,500 | Marmo Creativo";
const DESCRIPCION =
  "Página web diseñada a la medida de tu negocio, sin plantillas ni IA, lista en 72 horas hábiles. Incluye Google Maps, WhatsApp y el primer año de hosting y dominio. $3,500 MXN.";

export const metadata = {
  title: TITULO,
  description: DESCRIPCION,
  keywords: [
    "página web en 72 horas",
    "página web económica México",
    "landing page para negocio",
    "página web con hosting y dominio incluido",
    "página web para negocio local",
  ],
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/og-web.jpg", width: 1200, height: 630, alt: "Página Express - Marmo Creativo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Página Web Express en 72 Horas",
    description: "Diseñada a la medida, sin plantillas ni IA. $3,500 MXN con hosting y dominio el primer año.",
  },
  alternates: { canonical: "/paginas-web/express" },
};

const config: ServicePageConfig = {
  portafolio: "landing-pages",
  heroBg: "/images/landing_bg.jpg",
  eyebrow: "Página Express · Lista en 72 horas hábiles",
  title: "Tu página web, diseñada a la medida y lista en 72 horas",
  intro:
    "Una página profesional diseñada a mano para tu negocio: sin plantillas ni generadores de IA. Con Google Maps, WhatsApp y el primer año de hosting y dominio incluidos.",
  bullets: ["Diseño a la medida, sin plantillas ni IA", "72 horas hábiles · hosting y dominio el primer año incluidos"],
  card: {
    title: "Página Express",
    subtitle: "Una página diseñada a la medida de tu negocio",
    priceLabel: "Pago único",
    price: "$3,500 MXN",
    note: "Incluye hosting y dominio .com el primer año · Renovación: $1,500 MXN al año",
    cta: "Quiero mi Página Express",
    waText: "Hola, quiero mi Página Express en 72 horas",
  },
  why: {
    title: "Rápida, y hecha para ti.",
    text: "Cada página Express se diseña a mano para tu negocio. Es rápida porque es una sola página, una sola persona a cargo y un proceso claro.",
    stats: [
      { value: "72", title: "Horas hábiles", description: "Desde que recibimos tu pago y tu información completa" },
      { value: "1", title: "Página bien hecha", description: "Todo lo que tu cliente necesita ver, en un solo lugar" },
      { value: "0", title: "Plantillas", description: "Diseño hecho a mano para tu marca" },
    ],
  },
  process: {
    title: "Cómo trabajamos tu página",
    subtitle: "72 horas hábiles desde que tenemos tu información y tu pago.",
    steps: [
      { title: "Nos mandas tu logo, fotos y datos", day: "Inicio", icon: Search },
      { title: "Diseñamos tu página", day: "Día 1", icon: Palette },
      { title: "La revisas y aplicamos tus ajustes", day: "Día 2", icon: Code2 },
      { title: "Publicamos y damos de alta tu Google Maps", day: "Día 3", icon: Rocket },
    ],
  },
  cases: {
    title: "Algunas páginas que hemos hecho",
    text: "Entra y navégalas: están en línea.",
    items: [],
  },
  includes: {
    title: "Lo que incluye",
    subtitle: "$3,500 MXN, pago único",
    items: [
      { icon: Globe, title: "Diseño a la medida", description: "Hecho a mano para tu negocio, sin plantillas ni IA" },
      { icon: MapPin, title: "Google Maps", description: "Alta u optimización de tu perfil para que te encuentren por zona" },
      { icon: MessageCircle, title: "WhatsApp y formulario", description: "Tus clientes te escriben en un toque" },
      { icon: ShieldCheck, title: "Hosting, dominio y SSL", description: "El primer año incluido; después $1,500 MXN al año" },
      { icon: Clock, title: "72 horas hábiles", description: "Desde que recibimos tu pago y tu información completa" },
      { icon: Award, title: "1 ronda de ajustes", description: "Revisas y aplicamos tus cambios antes de publicar" },
    ],
  },
  cta: {
    title: "¿Arrancamos esta semana?",
    text: "Mándanos los datos de tu negocio por WhatsApp y en 72 horas hábiles tu página está en línea.",
    priceLabel: "Pago único",
    price: "$3,500 MXN",
  },
};

export default function Page() {
  return <ServicePage c={config} />;
}
