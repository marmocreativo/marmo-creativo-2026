import { Award, Building, Code2, Infinity as InfinityIcon, Palette, Rocket, Search, ShieldCheck, Users } from "lucide-react";
import { ServicePage, type ServicePageConfig } from "@/components/site/service-page";

export const metadata = {
  title: "Sitios Web a la Medida con Funciones Propias | Marmo Creativo",
  description:
    "Sitios web con funciones y herramientas programadas desde cero para tu negocio: citas, cotizadores, áreas de clientes y paneles. Diseño personalizado y 12 meses de soporte.",
  keywords: [
    "CMS personalizado México",
    "desarrollo de software a medida",
    "sistema de gestión de contenido custom",
    "desarrollo Laravel React México",
    "software empresarial a medida CDMX",
  ],
  openGraph: {
    title: "Sitios Web a la Medida con Funciones Propias | Marmo Creativo",
    description:
      "Sitios web con funciones programadas desde cero para tu negocio, con diseño personalizado.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-web.jpg",
        width: 1200,
        height: 630,
        alt: "Sitios Web a la Medida con Funciones Propias - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sitios Web a la Medida con Funciones Propias",
    description:
      "Funciones programadas desde cero y diseño personalizado. Cotización según tu proyecto.",
  },
  alternates: {
    canonical: "/paginas-web/a-medida",
  },
};

const config: ServicePageConfig = {
  portafolio: "cms-custom",
  heroBg: "/images/custom_bg.jpg",
  eyebrow: "Para cuando tu sitio necesita hacer algo, no solo mostrarse",
  title: "Sitios web con funciones hechas para tu negocio",
  intro:
    "Citas en línea, cotizadores, áreas de clientes, catálogos con filtros o paneles internos: si tu sitio necesita una función que no existe en un paquete, la programamos desde cero, con diseño personalizado.",
  bullets: [
    "Funciones programadas desde cero y diseño personalizado",
    "12 meses de soporte incluido después de la entrega",
  ],
  card: {
    title: "Sitio a medida",
    subtitle: "Diseño personalizado y funciones programadas desde cero",
    priceLabel: "Inversión",
    price: "Cotización a medida",
    priceNote: "Cada proyecto es distinto, lo cotizamos según tu alcance",
    note: "Consulta inicial sin costo · Incluye 12 meses de soporte",
    cta: "Platícanos tu proyecto",
    waText: "Hola, quisiera un sitio web a la medida",
  },
  why: {
    title: "Hecho a tu medida, de principio a fin.",
    text: "Un sitio pensado para cómo trabaja tu negocio, con acompañamiento extendido después de la entrega.",
    stats: [
      { value: "100%", title: "A tu medida", description: "Cada funcionalidad pensada para tu proceso real" },
      { value: "12", title: "Meses de soporte sin costo", description: "Acompañamiento extendido después de la entrega" },
    ],
  },
  extra: {
    title: "¿Cuándo necesitas un sitio a la medida?",
    text: "Cuando un paquete o un plugin ya no alcanzan para lo que tu negocio hace.",
    items: [
      { icon: Building, title: "Procesos únicos", description: "Flujos de trabajo que no se adaptan a soluciones estándar" },
      { icon: Users, title: "Múltiples roles", description: "Diferentes niveles de acceso y permisos" },
      { icon: InfinityIcon, title: "Crece contigo", description: "Una base que se puede ampliar cuando tu negocio crezca" },
    ],
  },
  process: {
    title: "Cómo trabajamos tu proyecto",
    subtitle: "Por fases: ves avances desde el principio y apruebas cada etapa.",
    steps: [
      { title: "Entendemos tu proceso y lo que debe hacer el sitio", day: "Fase 1", icon: Search },
      { title: "Diseño personalizado y plan de funciones", day: "Fase 2", icon: Palette },
      { title: "Programación con entregas parciales", day: "Fase 3", icon: Code2 },
      { title: "Entrega, capacitación y 12 meses de soporte", day: "Fase 4", icon: Rocket },
    ],
  },
  cases: {
    title: "Sitios a la medida que hoy funcionan",
    text: "Programados desde cero para procesos que ningún paquete resolvía.",
    items: [
      { image: "/images/custom/fitbyblue.png", tag: "Fitness", title: "Fit by Blue", description: "Plataforma a medida para gestionar usuarios y procesos propios del negocio", url: "https://fitbyblue.mx" },
      { image: "/images/custom/review.png", tag: "Certificaciones", title: "TOEIC MX", description: "Sistema de gestión de citas y exámenes de certificación construido desde cero", url: "https://toeic.mx" },
      { image: "/images/custom/diahmoes.png", tag: "Negocio a medida", title: "Diah Moes", url: "https://www.diahmoes.com.mx" },
    ],
  },
  includes: {
    title: "Lo que incluye tu proyecto",
    subtitle: "Cotización a medida · Consulta inicial sin costo",
    items: [
      { icon: Code2, title: "Programado desde cero", description: "Cada función construida para tu proceso" },
      { icon: Rocket, title: "Tecnología actual", description: "Rápido hoy y fácil de ampliar mañana" },
      { icon: ShieldCheck, title: "Tu información protegida", description: "Accesos por rol, respaldos y buenas prácticas de seguridad" },
      { icon: Award, title: "12 meses de soporte después de la entrega", description: "Acompañamiento extendido, sin costo extra" },
    ],
  },
  cta: {
    title: "¿Qué proceso haces hoy a mano o en Excel?",
    text: "Explícanoslo. Si se puede sistematizar, te decimos cómo y cuánto costaría.",
    priceLabel: "Inversión",
    price: "Cotización a medida",
  },
};

export default function Page() {
  return <ServicePage c={config} />;
}
