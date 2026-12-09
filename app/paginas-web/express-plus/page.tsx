import { Award, Building2, Code2, FileText, Images, MapPin, Palette, Rocket, Search, ShieldCheck } from "lucide-react";
import { ServicePage, type ServicePageConfig } from "@/components/site/service-page";

const TITULO = "Express Plus: Sitio Web de 5 Secciones en 5 Días | Marmo Creativo";
const DESCRIPCION =
  "Sitio web de hasta 5 secciones diseñadas a la medida, sin plantillas ni IA: inicio, nosotros, servicios, galería y contacto. Blog, SEO local y hosting el primer año. $5,000 MXN en 5 días hábiles.";

export const metadata = {
  title: TITULO,
  description: DESCRIPCION,
  keywords: [
    "sitio web para empresa México",
    "página web de varias secciones",
    "sitio web corporativo económico",
    "página web con blog y SEO local",
    "sitio web con hosting incluido",
  ],
  openGraph: {
    title: TITULO,
    description: DESCRIPCION,
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [{ url: "/og-web.jpg", width: 1200, height: 630, alt: "Express Plus - Marmo Creativo" }],
  },
  twitter: {
    card: "summary_large_image",
    title: "Express Plus: sitio de 5 secciones en 5 días",
    description: "Diseñado a la medida, sin plantillas ni IA. $5,000 MXN con hosting y dominio el primer año.",
  },
  alternates: { canonical: "/paginas-web/express-plus" },
};

const config: ServicePageConfig = {
  portafolio: "sitio-corporativo",
  heroBg: "/images/corporativo_bg.jpg",
  eyebrow: "Express Plus · Listo en 5 días hábiles",
  title: "Un sitio completo para tu negocio, en 5 días",
  intro:
    "Hasta 5 secciones diseñadas a la medida, sin plantillas ni IA: inicio, nosotros, servicios, galería y contacto. Con blog, SEO local y el primer año de hosting y dominio incluidos.",
  bullets: ["Hasta 5 secciones diseñadas a la medida", "5 días hábiles · hosting y dominio el primer año incluidos"],
  card: {
    title: "Express Plus",
    subtitle: "Hasta 5 secciones, diseñadas a la medida",
    priceLabel: "Pago único",
    price: "$5,000 MXN",
    note: "Incluye hosting y dominio .com el primer año · Renovación: $1,500 MXN al año",
    cta: "Quiero mi Express Plus",
    waText: "Hola, quiero mi sitio Express Plus",
  },
  why: {
    title: "Cuando una sola página ya no alcanza.",
    text: "Si tienes varios servicios, equipo, trayectoria o casos que mostrar, necesitas secciones. Express Plus las ordena para que tu cliente encuentre lo que busca y te escriba.",
    stats: [
      { value: "5", title: "Secciones", description: "Inicio, nosotros, servicios, galería y contacto, o las que necesites" },
      { value: "5", title: "Días hábiles", description: "Desde que recibimos tu pago y tu información completa" },
    ],
  },
  process: {
    title: "Cómo trabajamos tu sitio",
    subtitle: "5 días hábiles desde que tenemos tu información y tu pago.",
    steps: [
      { title: "Nos mandas tu información y fotos", day: "Día 1", icon: Search },
      { title: "Diseñamos tus secciones", day: "Días 1-3", icon: Palette },
      { title: "Revisas y aplicamos tus ajustes", day: "Día 4", icon: Code2 },
      { title: "Publicamos con SEO local y Google Maps", day: "Día 5", icon: Rocket },
    ],
  },
  cases: {
    title: "Algunos sitios que hemos hecho",
    text: "Entra a cualquiera y navégalo: están en línea.",
    items: [],
  },
  includes: {
    title: "Lo que incluye",
    subtitle: "$5,000 MXN, pago único",
    items: [
      { icon: Building2, title: "Hasta 5 secciones", description: "Inicio, nosotros, servicios, galería y contacto" },
      { icon: Images, title: "Galería de fotos", description: "Tus trabajos, tu local o tu equipo" },
      { icon: FileText, title: "Blog básico", description: "Para publicar noticias y artículos que te ayuden en Google" },
      { icon: MapPin, title: "SEO local y Google Maps", description: "Para que te encuentren por zona y servicio" },
      { icon: ShieldCheck, title: "Hosting, dominio y SSL", description: "El primer año incluido; después $1,500 MXN al año" },
      { icon: Award, title: "1 ronda de ajustes", description: "Revisas y aplicamos tus cambios antes de publicar" },
    ],
  },
  cta: {
    title: "¿Tu negocio necesita más de una página?",
    text: "Cuéntanos qué secciones te imaginas y te decimos cómo quedaría tu sitio.",
    priceLabel: "Pago único",
    price: "$5,000 MXN",
  },
};

export default function Page() {
  return <ServicePage c={config} />;
}
