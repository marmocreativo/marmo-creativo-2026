import Link from "next/link";
import { CarruselPortafolio } from "@/components/portafolio/carrusel";
import { CATEGORIAS_WEB } from "@/lib/portafolio-categorias";
import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  FileText,
  PenTool,
  RefreshCw,
  ShoppingCart,
} from "lucide-react";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { PageHero } from "@/components/site/service-page";
import { btnLight, cardClass, CtaBand, PlansTable, Section, SectionHeader, SplitSection, type Plan } from "@/components/site/blocks";
import { whatsappLink } from "@/lib/seo/oferta";

export const metadata = {
  title: "Páginas Web Profesionales | Marmo Creativo",
  description:
    "Página Express en 72 horas desde $3,500, sitios corporativos, WordPress, tiendas en línea, sistemas a medida y mantenimiento web. Hablas directo con quien hace tu página.",
  keywords: [
    "páginas web México",
    "desarrollo web profesional CDMX",
    "landing page sitio corporativo e-commerce",
    "agencia de desarrollo web",
    "diseño y desarrollo de páginas web a medida",
  ],
  openGraph: {
    title: "Páginas Web Profesionales | Marmo Creativo",
    description:
      "Página Express en 72 horas, sitios corporativos, WordPress, tiendas en línea, sistemas a medida y mantenimiento web.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-web.jpg",
        width: 1200,
        height: 630,
        alt: "Páginas Web Profesionales - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Páginas Web Profesionales",
    description:
      "¿Rápido o a la medida? Desde $3,500 en 72 horas hasta sistemas a medida.",
  },
  alternates: {
    canonical: "/paginas-web",
  },
};

const caminos = [
  {
    icon: Clock,
    title: "Página Express",
    meta: "Desde $3,500 · 72 horas",
    text: "Estructura probada para tu giro, con tu marca. Ideal si hoy no tienes página o la que tienes no sirve.",
    href: "/precios",
    cta: "Ver precios",
  },
  {
    icon: PenTool,
    title: "A la medida",
    meta: "Desde $7,000 · 3-6 semanas",
    text: "Diseño desde cero, WordPress, tiendas en línea y sistemas. Para empresas que necesitan algo propio.",
    href: "#paquetes",
    cta: "Ver paquetes",
  },
];

const featuredPackages: Plan[] = [
  {
    name: "Página Express",
    badge: "Más popular",
    price: "$3,500",
    unit: "MXN",
    note: "Entrega: 72 horas hábiles",
    lead: "Una página con estructura probada para tu giro, Google Maps, WhatsApp y el primer año de hosting y dominio incluidos.",
    cta: "Ver detalles",
    href: "/precios",
    featured: true,
  },
  {
    name: "Sitio Corporativo",
    price: "$7,000",
    unit: "MXN",
    note: "Entrega: 3-4 semanas",
    lead: "Diseñado desde cero, con varias secciones, para empresas que ya crecieron y necesitan explicar bien lo que hacen.",
    cta: "Ver detalles",
    href: "/paginas-web/sitio-corporativo",
  },
  {
    name: "Sistemas a medida",
    price: "A medida",
    note: "Entrega: según alcance",
    lead: "Cuando tu negocio tiene procesos que ninguna herramienta estándar resuelve: citas, usuarios, inventarios, reportes.",
    cta: "Ver detalles",
    href: "/paginas-web/cms-custom",
  },
];

const secondaryPackages = [
  { icon: FileText, title: "WordPress", price: "$8,000", delivery: "4 semanas", href: "/paginas-web/wordpress" },
  { icon: ShoppingCart, title: "Tienda en línea", price: "$20,000", delivery: "5-6 semanas", href: "/paginas-web/ecommerce" },
  { icon: RefreshCw, title: "Mantenimiento", price: "Desde $800/mes", delivery: "Planes mensuales", href: "/paginas-web/mantenimiento" },
];

export default function Page() {
  return (
    <>
      <PageHero
        bg="/images/web_bg.jpg"
        eyebrow="Páginas web"
        title="¿Rápido o a la medida? Tú eliges."
        intro="Si necesitas aparecer en Google ya, tienes la Página Express en 72 horas. Si tu empresa necesita un sitio diseñado desde cero, una tienda o un sistema, lo hacemos a la medida. En los dos casos hablas directo con quien lo hace."
        actions={
          <>
            <a href="#paquetes" className={btnLight}>
              Ver paquetes
              <ChevronRight className="w-4 h-4" />
            </a>
            <a
              href={whatsappLink("Hola, quisiera una consulta gratis")}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
            >
              <SiWhatsapp className="w-4 h-4" />
              O pide una consulta gratis
            </a>
          </>
        }
      />

      <SplitSection
        bg="bg-white"
        title="Dos caminos, el mismo trato"
        text="La diferencia está en el tiempo y en qué tan desde cero se diseña. El trato directo, los precios fijos y los plazos claros son iguales en los dos."
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {caminos.map((c) => (
            <Link key={c.title} href={c.href} className={`${cardClass} group flex flex-col`}>
              <c.icon className="w-6 h-6 text-primary mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-light text-foreground">{c.title}</h3>
              <p className="mt-1 text-sm text-primary">{c.meta}</p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">{c.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                {c.cta}
                <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </SplitSection>

      <Section bg="bg-neutral-100" id="paquetes">
        <SectionHeader title="Nuestros paquetes" text="Precio fijo y plazo claro en cada uno. Si tu negocio crece, te descontamos lo que ya pagaste." />
        <PlansTable plans={featuredPackages} />

        <div className="mt-8 rounded-xl border border-foreground/80 bg-white overflow-hidden">
          <div className="bg-neutral-100 border-b border-foreground/80 px-6 py-5">
            <h3 className="text-xl font-light text-foreground">Otros servicios</h3>
          </div>
          <ul className="divide-y divide-border">
            {secondaryPackages.map((p) => (
              <li key={p.href}>
                <Link
                  href={p.href}
                  className="group grid grid-cols-[auto_1fr_auto] md:grid-cols-[auto_2fr_1fr_1fr_auto] items-center gap-4 px-6 py-5 hover:bg-neutral-50 transition-colors"
                >
                  <p.icon className="w-6 h-6 text-primary" strokeWidth={1.5} />
                  <span className="text-foreground">{p.title}</span>
                  <span className="hidden md:block text-sm text-foreground">{p.price}</span>
                  <span className="hidden md:block text-sm text-muted-foreground">{p.delivery}</span>
                  <ArrowUpRight className="w-4 h-4 text-muted-foreground group-hover:text-primary transition-colors" />
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <p className="mt-6 text-sm text-muted-foreground">
          ¿Quieres comparar todo lado a lado?{" "}
          <Link href="/precios" className="text-primary underline underline-offset-4">
            Ve la tabla completa de precios
          </Link>
          .
        </p>
        <CarruselPortafolio categoria={CATEGORIAS_WEB} titulo="Proyectos de páginas web" className="mt-16" />
      </Section>

      <CtaBand
        bg="bg-white"
        title="¿No sabes cuál te conviene?"
        text="Cuéntanos qué vende tu negocio y a quién. Te decimos en un mensaje qué paquete te sirve, aunque sea el más barato."
        cta="Pregúntanos por WhatsApp"
        href={whatsappLink("Hola, no sé qué paquete me conviene. Mi negocio es:")}
      />
    </>
  );
}
