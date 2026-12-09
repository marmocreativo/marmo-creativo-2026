import { Award, Building, Code2, Infinity as InfinityIcon, Palette, Rocket, Search, ShieldCheck, Users } from "lucide-react";
import { ServicePage, type ServicePageConfig } from "@/components/site/service-page";

export const metadata = {
  title: "Sistemas a Medida y CMS Personalizado | Marmo Creativo",
  description:
    "Sistemas de gestión de contenido construidos a la medida de tu negocio, con tecnologías modernas como Laravel, React y Supabase. Cotización a medida según tu proyecto.",
  keywords: [
    "CMS personalizado México",
    "desarrollo de software a medida",
    "sistema de gestión de contenido custom",
    "desarrollo Laravel React México",
    "software empresarial a medida CDMX",
  ],
  openGraph: {
    title: "Sistemas a Medida y CMS Personalizado | Marmo Creativo",
    description:
      "Sistemas de gestión de contenido construidos a la medida de tu negocio, con tecnologías modernas.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-web.jpg",
        width: 1200,
        height: 630,
        alt: "Sistemas a Medida y CMS Personalizado - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Sistemas a Medida y CMS Personalizado",
    description:
      "Cada línea de código a tu medida. Cotización según tu proyecto.",
  },
  alternates: {
    canonical: "/paginas-web/cms-custom",
  },
};

const config: ServicePageConfig = {
  portafolio: "cms-custom",
  heroBg: "/images/custom_bg.jpg",
  eyebrow: "Para negocios cuyos procesos no caben en una solución estándar",
  title: "Un sistema hecho para cómo trabaja tu negocio",
  intro:
    "Cuando las soluciones estándar no cubren lo que tu negocio necesita, construimos un sistema a la medida, con tecnologías modernas como Laravel, React y Supabase.",
  bullets: [
    "Cada funcionalidad pensada para tu proceso real",
    "12 meses de soporte incluido después de la entrega",
  ],
  card: {
    title: "Sistema a medida",
    subtitle: "Construido desde cero, a la medida de tu negocio",
    priceLabel: "Inversión",
    price: "Cotización a medida",
    priceNote: "Cada proyecto es distinto, lo cotizamos según tu alcance",
    note: "Consulta inicial sin costo · Incluye 12 meses de soporte",
    cta: "Platícanos tu proyecto",
    waText: "Hola, quisiera platicar sobre un sistema a medida",
  },
  why: {
    title: "Hecho a tu medida, de principio a fin.",
    text: "Un sistema pensado para cómo trabaja tu negocio, con acompañamiento extendido después de la entrega.",
    stats: [
      { value: "100%", title: "A tu medida", description: "Cada funcionalidad pensada para tu proceso real" },
      { value: "12", title: "Meses de soporte sin costo", description: "Acompañamiento extendido después de la entrega" },
    ],
  },
  extra: {
    title: "¿Cuándo necesitas algo hecho a tu medida?",
    text: "Las soluciones estándar no siempre cubren las necesidades específicas de cada empresa.",
    items: [
      { icon: Building, title: "Procesos únicos", description: "Flujos de trabajo que no se adaptan a soluciones estándar" },
      { icon: Users, title: "Múltiples roles", description: "Diferentes niveles de acceso y permisos" },
      { icon: InfinityIcon, title: "Crece contigo", description: "Una base que se puede ampliar cuando tu negocio crezca" },
    ],
  },
  process: {
    title: "Nuestro proceso de desarrollo",
    subtitle: "Metodología ágil, pensada para llegar a un resultado sólido",
    steps: [
      { title: "Descubrimiento y análisis de requisitos", day: "Fase 1", icon: Search },
      { title: "Arquitectura y planificación del sistema", day: "Fase 2", icon: Palette },
      { title: "Desarrollo con metodología ágil", day: "Fase 3", icon: Code2 },
      { title: "Entrega, capacitación y 12 meses de soporte", day: "Fase 4", icon: Rocket },
    ],
  },
  cases: {
    title: "Sistemas que hoy mueven negocios",
    text: "Construidos desde cero para procesos que ninguna herramienta estándar resolvía.",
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
      { icon: Code2, title: "100% personalizado", description: "Cada línea de código construida para tu proceso, no una plantilla" },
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
