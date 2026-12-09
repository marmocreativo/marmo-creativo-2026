import Link from "next/link";
import { CarruselPortafolio } from "@/components/portafolio/carrusel";
import { CATEGORIAS_WEB } from "@/lib/portafolio-categorias";
import {
  ArrowUpRight,
  ChevronRight,
  Clock,
  FileText,
  Layers,
  PenTool,
  ShieldCheck,
  ShoppingCart,
} from "lucide-react";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { PageHero } from "@/components/site/service-page";
import { btnLight, cardClass, CtaBand, PlansTable, Section, SectionHeader, SplitSection, type Plan } from "@/components/site/blocks";
import { paquetesWeb, whatsappLink } from "@/lib/seo/oferta";

export const metadata = {
  title: "Páginas Web Profesionales | Marmo Creativo",
  description:
    "Express en 72 horas por $3,500, Express Plus de 5 secciones por $5,000, WordPress desde $6,000, sitios a la medida y mantenimiento desde $500 al mes. Hablas directo con quien hace tu página.",
  keywords: [
    "páginas web México",
    "desarrollo web profesional CDMX",
    "página web express WordPress a la medida",
    "agencia de desarrollo web",
    "diseño y desarrollo de páginas web a medida",
  ],
  openGraph: {
    title: "Páginas Web Profesionales | Marmo Creativo",
    description:
      "Express, Express Plus, WordPress, sitios a la medida y mantenimiento y seguridad.",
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
      "Cinco formas de tener tu página: desde $3,500 en 72 horas hasta sitios a la medida.",
  },
  alternates: {
    canonical: "/paginas-web",
  },
};

const caminos = [
  { icon: Clock, title: "Express", meta: "$3,500 · 72 horas", text: "Si necesitas aparecer en Google ya: una página diseñada a la medida, con hosting y dominio incluidos.", href: "/paginas-web/express" },
  { icon: Layers, title: "Express Plus", meta: "$5,000 · 5 días", text: "Si tienes varios servicios que mostrar: hasta 5 secciones con contacto, galería y blog.", href: "/paginas-web/express-plus" },
  { icon: FileText, title: "WordPress", meta: "Desde $6,000 · 4 semanas", text: "Si quieres actualizar tu sitio tú mismo, sin depender de nadie.", href: "/paginas-web/wordpress" },
  { icon: PenTool, title: "A medida", meta: "Cotización", text: "Si tu sitio necesita hacer algo: citas, cotizadores, áreas de clientes o paneles programados desde cero.", href: "/paginas-web/a-medida" },
  { icon: ShieldCheck, title: "Mantenimiento y Seguridad", meta: "Desde $500 al mes", text: "Si ya tienes sitio y nadie lo cuida: respaldos, actualizaciones y protección.", href: "/paginas-web/mantenimiento" },
];

const featuredPackages: Plan[] = paquetesWeb.map((p) => ({ ...p, unit: p.unit ?? "MXN", featured: Boolean(p.badge) }));

const secondaryPackages = [
  { icon: ShieldCheck, title: "Mantenimiento y Seguridad", price: "Desde $500/mes", delivery: "Sin plazo forzoso", href: "/paginas-web/mantenimiento" },
  { icon: ShoppingCart, title: "Tienda en línea", price: "Desde $20,000", delivery: "5-6 semanas", href: "/paginas-web/ecommerce" },
];

export default function Page() {
  return (
    <>
      <PageHero
        bg="/images/web_bg.jpg"
        eyebrow="Páginas web"
        title="Cinco servicios. Uno es para ti."
        intro="Todas las hace una persona, no un generador de IA, y en todas hablas directo con quien las hace. Lo que cambia es el tamaño, el tiempo y lo que tu sitio necesita hacer."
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
        title="¿Cuál es para ti?"
        text="Elige según lo que necesitas hoy. Si tu negocio crece, pasas al siguiente y te descontamos lo que ya pagaste."
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {caminos.map((c) => (
            <Link key={c.title} href={c.href} className={`${cardClass} group flex flex-col`}>
              <c.icon className="w-6 h-6 text-primary mb-4" strokeWidth={1.5} />
              <h3 className="text-2xl font-light text-foreground">{c.title}</h3>
              <p className="mt-1 text-sm text-primary">{c.meta}</p>
              <p className="mt-4 text-sm text-muted-foreground leading-relaxed flex-1">{c.text}</p>
              <span className="mt-6 inline-flex items-center gap-1.5 text-sm font-medium text-foreground group-hover:text-primary transition-colors">
                Ver {c.title}
                <ChevronRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>
      </SplitSection>

      <Section bg="bg-neutral-100" id="paquetes">
        <SectionHeader title="Nuestros paquetes" text="Precio fijo y plazo claro en cada uno. Si tu negocio crece, te descontamos lo que ya pagaste." />
        <PlansTable plans={featuredPackages} cols={4} />

        <div className="mt-8 rounded-xl border border-foreground/80 bg-white overflow-hidden">
          <div className="bg-neutral-100 border-b border-foreground/80 px-6 py-5">
            <h3 className="text-xl font-light text-foreground">También</h3>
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
