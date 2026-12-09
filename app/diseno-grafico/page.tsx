import Image from "next/image";
import { CarruselPortafolio } from "@/components/portafolio/carrusel";
import { Award, Briefcase, Globe, Package, Printer, Target } from "lucide-react";
import { SiInstagram } from "@icons-pack/react-simple-icons";
import { PageHero } from "@/components/site/service-page";
import { btnDark, btnLight, CtaBand, IconCard, PlansTable, Section, SectionHeader, SplitSection, type Plan } from "@/components/site/blocks";
import { whatsappLink } from "@/lib/seo/oferta";
import { ChevronRight } from "lucide-react";

export const metadata = {
  title: "Diseño Gráfico Profesional | Marmo Creativo",
  description:
    "Branding completo, contenido para redes sociales y material gráfico que hacen que tu marca destaque. Identidades visuales memorables desde $3,000 MXN.",
  keywords: [
    "diseño gráfico México",
    "branding y diseño de marca CDMX",
    "diseño para redes sociales",
    "diseño de logo profesional",
    "identidad visual empresarial",
  ],
  openGraph: {
    title: "Diseño Gráfico Profesional | Marmo Creativo",
    description:
      "Branding completo, contenido para redes sociales y material gráfico que hacen que tu marca destaque.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-web.jpg",
        width: 1200,
        height: 630,
        alt: "Diseño Gráfico Profesional - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Diseño Gráfico Profesional",
    description:
      "Diseños que impactan. Branding, redes sociales y material gráfico.",
  },
  alternates: {
    canonical: "/diseno-grafico",
  },
};

const heroServices = [
  { icon: Briefcase, title: "Branding completo", price: "Desde $3,000" },
  { icon: SiInstagram, title: "Redes sociales", price: "Desde $2,200/mes" },
  { icon: Printer, title: "Material gráfico", price: "Cotización personalizada" },
];

const gallery = [
  { image: "/images/grafico/grafico-1.webp", title: "70 Aniversario Sonora Santanera", tag: "Redes" },
  { image: "/images/grafico/grafico-3.webp", title: "Logo CES ENERGY", tag: "Branding" },
  { image: "/images/grafico/grafico-5.webp", title: "Glass Studio", tag: "Branding" },
  { image: "/images/grafico/grafico-6.webp", title: "CREE-IXE", tag: "Redes sociales" },
  { image: "/images/grafico/grafico-9.webp", title: "Key Productions", tag: "Impresos" },
  { image: "/images/grafico/grafico-12.webp", title: "Capetillo Producciones", tag: "Redes sociales" },
];

const brandingIncludes = [
  { icon: Target, title: "Identidad corporativa" },
  { icon: Briefcase, title: "Papelería empresarial" },
  { icon: Package, title: "Packaging y etiquetas" },
  { icon: Globe, title: "Aplicaciones digitales" },
  { icon: Printer, title: "Material publicitario" },
  { icon: Award, title: "Manual de marca" },
];

const socialPlans: Plan[] = [
  {
    name: "Básico",
    price: "$2,200",
    unit: "MXN / mes",
    lead: "Contenido esencial para redes sociales",
    cta: "Contratar",
    href: whatsappLink("Hola, me interesa el plan Básico de redes sociales"),
    external: true,
  },
  {
    name: "Profesional",
    badge: "Más popular",
    price: "$4,000",
    unit: "MXN / mes",
    lead: "Contenido completo para múltiples plataformas",
    cta: "Contratar",
    href: whatsappLink("Hola, me interesa el plan Profesional de redes sociales"),
    external: true,
    featured: true,
  },
  {
    name: "Premium",
    price: "$7,000",
    unit: "MXN / mes",
    lead: "Suite completa de contenido premium",
    cta: "Contratar",
    href: whatsappLink("Hola, me interesa el plan Premium de redes sociales"),
    external: true,
  },
];

export default function Page() {
  return (
    <>
      <PageHero
        bg="/images/grafico_bg.jpg"
        eyebrow="Diseño gráfico"
        title="Tu marca, bien hecha desde el logo hasta el post."
        intro="Logotipos, identidad completa, contenido para redes e impresos. Y como también programamos, tu marca llega igual de bien a tu página web."
        actions={
          <a href="#trabajos" className={btnLight}>
            Ver nuestros trabajos
            <ChevronRight className="w-4 h-4" />
          </a>
        }
      >
        <div className="bg-white text-foreground shadow-2xl">
          <div className="px-6 sm:px-8 py-6 border-b border-border">
            <h2 className="text-2xl font-light">Lo que hacemos</h2>
          </div>
          <ul className="divide-y divide-border">
            {heroServices.map((s) => (
              <li key={s.title} className="flex items-center gap-4 px-6 sm:px-8 py-5">
                <s.icon className="w-6 h-6 text-primary shrink-0" />
                <span className="flex-1">{s.title}</span>
                <span className="text-sm text-muted-foreground">{s.price}</span>
              </li>
            ))}
          </ul>
        </div>
      </PageHero>

      <Section bg="bg-white" id="trabajos">
        <SectionHeader
          title="Algunos trabajos recientes"
          text="Logotipos, redes e impresos para marcas como Sonora Santanera, CES Energy y Capetillo Producciones."
        />
        <CarruselPortafolio categoria="diseno-grafico" className="mt-16" />
      </Section>

      <SplitSection
        bg="bg-neutral-100"
        title="Branding completo desde $3,000"
        text="Logo, colores, tipografías, papelería y manual de uso, listo para aplicarse en tu página, tus redes y tus impresos. Entrega: 10-15 días."
        extra={
          <a
            href={whatsappLink("Hola, quisiera mi branding completo")}
            target="_blank"
            rel="noopener noreferrer"
            className={`${btnDark} mt-8`}
          >
            Solicitar mi diseño
            <ChevronRight className="w-4 h-4" />
          </a>
        }
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {brandingIncludes.map((b) => (
            <IconCard key={b.title} {...b} />
          ))}
        </div>
      </SplitSection>

      <Section bg="bg-white">
        <SectionHeader
          title="Paquetes para redes sociales"
          text="Diseño mensual para tus redes, hecho por quien ya conoce tu marca."
        />
        <PlansTable plans={socialPlans} />
      </Section>

      <CtaBand
        bg="bg-neutral-100"
        title="¿Cómo se ve hoy tu marca?"
        text="Mándanos tu logo actual (si tienes) y te decimos qué haríamos con él."
        cta="Empezar ahora"
        href={whatsappLink("Hola, quisiera empezar mi proyecto de diseño")}
      />
    </>
  );
}
