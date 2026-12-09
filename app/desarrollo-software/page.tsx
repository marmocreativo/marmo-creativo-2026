import Image from "next/image";
import { CarruselPortafolio } from "@/components/portafolio/carrusel";
import { Cog, Code, Globe, Monitor, Rocket, Settings, Smartphone, Target, Workflow, Zap } from "lucide-react";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { PageHero } from "@/components/site/service-page";
import { CtaBand, IconCard, PlansTable, Section, SectionHeader, SplitSection, type Plan } from "@/components/site/blocks";
import { whatsappLink } from "@/lib/seo/oferta";

export const metadata = {
  title: "Desarrollo de Software a Medida | Marmo Creativo",
  description:
    "Apps móviles, de escritorio, web y automatizaciones a la medida de tu empresa. Software que quita trabajo repetitivo, con un solo desarrollo para todas las plataformas.",
  keywords: [
    "desarrollo de software México",
    "desarrollo de apps multiplataforma",
    "React Native Electron automatizaciones",
    "desarrollo de aplicaciones a medida CDMX",
    "software empresarial JavaScript",
  ],
  openGraph: {
    title: "Desarrollo de Software a Medida | Marmo Creativo",
    description:
      "Apps móviles, aplicaciones de escritorio, web apps y automatizaciones con JavaScript multiplataforma.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-desarrollo.jpg",
        width: 1200,
        height: 630,
        alt: "Desarrollo de Software a Medida - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Desarrollo de Software a Medida",
    description:
      "Software que quita trabajo repetitivo: apps móviles, escritorio, web y automatizaciones.",
  },
  alternates: {
    canonical: "/desarrollo-software",
  },
};

const techStack = [
  { logo: "/images/tech/react.png", name: "React", description: "Web, iOS + Android" },
  { logo: "/images/tech/electron.png", name: "Electron", description: "Windows + macOS + Linux" },
  { logo: "/images/tech/n8n.png", name: "Automatizaciones", description: "Multiplataforma" },
];

const casos = [
  { icon: Workflow, title: "Genetic Lab", description: "Herramientas internas para sus procesos de laboratorio, conectadas a su sitio." },
  { icon: Target, title: "TOEIC MX", description: "Sistema de citas y exámenes de certificación construido desde cero." },
  { icon: Settings, title: "Fit by Blue", description: "Plataforma para gestionar usuarios y procesos propios del negocio." },
];

const advantages = [
  { icon: Code, title: "Un desarrollo, todas las pantallas", description: "Web, celular y computadora con la misma base de código." },
  { icon: Zap, title: "Menos tiempo y menos costo", description: "Lo que se hace una vez sirve en todas las plataformas." },
  { icon: Target, title: "Pensado para tu operación", description: "Partimos de cómo trabaja tu equipo hoy, no de una plantilla de software." },
  { icon: Workflow, title: "Se conecta con lo que ya usas", description: "Excel, correo, WhatsApp, tu sistema contable o cualquier API." },
  { icon: Settings, title: "Cambios en un solo lugar", description: "Una mejora se aplica en todas las plataformas a la vez." },
  { icon: Rocket, title: "Listo para crecer", description: "Si mañana tienes el doble de usuarios, sigue funcionando." },
];

const services: (Plan & { icon: typeof Cog })[] = [
  {
    icon: Smartphone,
    name: "Apps móviles",
    price: "$45,000",
    unit: "MXN desde",
    note: "Entrega: 15-30 días",
    lead: "React Native para iOS y Android con rendimiento nativo",
    items: ["Una base de código para ambas plataformas", "Publicación en stores incluida", "Push notifications integradas"],
    cta: "Cotizar",
    href: whatsappLink("Hola, quisiera cotizar Apps Móviles"),
    external: true,
  },
  {
    icon: Monitor,
    name: "Apps de escritorio",
    price: "$55,000",
    unit: "MXN desde",
    note: "Entrega: 20-40 días",
    lead: "Electron y Tauri para Windows, macOS y Linux",
    items: ["Multiplataforma: Windows, macOS, Linux", "Instaladores automáticos", "Auto-updates incluidos"],
    cta: "Cotizar",
    href: whatsappLink("Hola, quisiera cotizar Apps de Escritorio"),
    external: true,
  },
  {
    icon: Globe,
    name: "Aplicaciones web",
    price: "$35,000",
    unit: "MXN desde",
    note: "Entrega: 10-25 días",
    lead: "React SPAs y PWAs modernas y escalables",
    items: ["Single Page Applications (SPA)", "Progressive Web Apps (PWA)", "Performance ultra-optimizado"],
    cta: "Cotizar",
    href: whatsappLink("Hola, quisiera cotizar Aplicaciones Web"),
    external: true,
  },
  {
    icon: Cog,
    name: "Automatizaciones",
    price: "$25,000",
    unit: "MXN desde",
    note: "Entrega: 5-15 días",
    lead: "Bots y scripts que eliminan trabajo repetitivo",
    items: ["Integración con APIs y servicios", "Web scraping inteligente", "Reportes y notificaciones automáticas"],
    cta: "Cotizar",
    href: whatsappLink("Hola, quisiera cotizar Automatizaciones"),
    external: true,
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        bg="/images/software_bg.jpg"
        eyebrow="Desarrollo de software a medida"
        title="Software que quita trabajo repetitivo de tu empresa"
        intro="Apps, sistemas internos y automatizaciones para que tu equipo deje de copiar y pegar entre Excel, correo y WhatsApp. Un solo desarrollo que funciona en web, celular y computadora."
        bullets={["Un solo desarrollo para web, iOS, Android y escritorio", "Te entregamos el código: es tuyo"]}
      >
        <div className="bg-white text-foreground p-6 sm:p-8 shadow-2xl">
          <h2 className="text-2xl font-light">Tecnologías que dominamos</h2>
          <div className="mt-6 grid grid-cols-3 gap-px bg-border border border-border">
            {techStack.map((t) => (
              <div key={t.name} className="bg-white p-4 flex flex-col items-center text-center">
                <Image src={t.logo} alt={t.name} width={48} height={48} className="h-12 w-12 object-contain" />
                <div className="mt-3 text-sm font-medium">{t.name}</div>
                <div className="text-xs text-muted-foreground">{t.description}</div>
              </div>
            ))}
          </div>
          <a
            href={whatsappLink("Hola, quisiera platicar sobre desarrollo de software")}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 w-full inline-flex items-center justify-center gap-2 bg-foreground text-background px-6 py-4 text-sm font-medium hover:opacity-90 transition-opacity"
          >
            <SiWhatsapp className="w-4 h-4" />
            Platícanos tu proyecto
          </a>
        </div>
      </PageHero>

      <SplitSection
        bg="bg-white"
        title="Software que ya está funcionando"
        text="Algunos sistemas que hicimos para resolver procesos concretos de nuestros clientes."
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {casos.map((c) => (
            <IconCard key={c.title} {...c} />
          ))}
        </div>
      </SplitSection>

      <Section bg="bg-neutral-100">
        <SectionHeader
          title="Por qué lo hacemos así"
          text="Usamos una sola tecnología (JavaScript) para web, celular y escritorio. Para ti significa menos costo y cambios más rápidos."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {advantages.map((a) => (
            <IconCard key={a.title} {...a} />
          ))}
        </div>
      </Section>

      <Section bg="bg-white">
        <SectionHeader
          title="Servicios de desarrollo de software"
          text="Precio de arranque y plazo de cada tipo de proyecto. El costo final depende del alcance."
        />
        <PlansTable plans={services} cols={4} />
        <CarruselPortafolio categoria="desarrollo-software" className="mt-16" />
      </Section>

      <CtaBand
        bg="bg-neutral-100"
        title="¿Qué haces a mano que podría hacerse solo?"
        text="Cuéntanos el proceso y te decimos si se puede automatizar y cuánto costaría."
        cta="Platícanos tu proceso"
        href={whatsappLink("Hola, quisiera empezar mi proyecto de software")}
      />
    </>
  );
}
