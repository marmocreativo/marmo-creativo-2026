import { Database, RefreshCw, Search, Shield, Zap } from "lucide-react";
import { CarruselPortafolio } from "@/components/portafolio/carrusel";
import { TestimonialsSlider } from "@/components/home/testimonials-slider";
import { PageHero } from "@/components/site/service-page";
import { CtaBand, IconCard, PlansTable, Section, SectionHeader, SplitSection, StatCard, type Plan } from "@/components/site/blocks";
import { descuentosMantenimiento, planesMantenimiento, whatsappLink } from "@/lib/seo/oferta";
import { testimonios } from "@/lib/testimonios";

export const metadata = {
  title: "Mantenimiento y Seguridad Web | Marmo Creativo",
  description:
    "Si tu sitio fue abandonado por negligencia propia o de tu desarrollador anterior, lo rescatamos y lo mantenemos seguro, actualizado y funcionando. Planes desde $500 MXN/mes.",
  keywords: [
    "mantenimiento web para empresas México",
    "rescate de sitio web abandonado",
    "mantenimiento WordPress empresarial",
    "soporte web mensual CDMX",
    "sitio web abandonado por desarrollador",
  ],
  openGraph: {
    title: "Mantenimiento y Seguridad Web | Marmo Creativo",
    description:
      "Si tu sitio fue abandonado por negligencia propia o de tu desarrollador anterior, lo rescatamos y lo mantenemos funcionando.",
    siteName: "Marmo Creativo",
    locale: "es_MX",
    type: "website",
    images: [
      {
        url: "/og-web.jpg",
        width: 1200,
        height: 630,
        alt: "Mantenimiento y Seguridad Web - Marmo Creativo",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mantenimiento y Seguridad Web",
    description:
      "Rescatamos sitios abandonados y los mantenemos funcionando. Desde $500 MXN/mes.",
  },
  alternates: {
    canonical: "/paginas-web/mantenimiento",
  },
};

const whyCritical = [
  { value: "24/7", title: "Monitoreo continuo", description: "Vigilancia constante, no revisiones esporádicas" },
  { value: "99.9%", title: "Tiempo en línea", description: "Siempre disponible para tus clientes" },
];

const services = [
  { icon: Shield, title: "Seguridad avanzada", description: "Protección 24/7 contra malware y hackers" },
  { icon: RefreshCw, title: "Updates automáticos", description: "WordPress, plugins y temas siempre actualizados" },
  { icon: Database, title: "Backups seguros", description: "Copias automáticas en la nube" },
  { icon: Zap, title: "Optimización de velocidad", description: "Sitio rápido y mejor ranking SEO" },
  { icon: Search, title: "Monitoreo SEO", description: "Seguimiento constante del posicionamiento" },
];

const plans: Plan[] = planesMantenimiento;

const testimonials = testimonios;

export default function Page() {
  return (
    <>
      <PageHero
        bg="/images/mantenimiento_bg.jpg"
        eyebrow="Para sitios que se quedaron sin quien los cuide"
        title="Tu sitio no debería quedar abandonado otra vez"
        intro="El programador desapareció, nadie actualiza los plugins y nadie sabe dónde está el hosting. Le pasa a muchas empresas. Lo revisamos, lo ponemos al día y lo cuidamos cada mes."
        bullets={["Protección 24/7 contra hackers y caídas", "Sin plazo forzoso: paga 6 meses y te regalamos 1, paga el año y te regalamos 2"]}
      >
        <div className="bg-white text-foreground p-6 sm:p-8 shadow-2xl">
          <p className="text-xs tracking-[0.15em] uppercase text-primary">Señales de alerta</p>
          <h2 className="mt-2 text-2xl font-light">¿Te suena alguna?</h2>
          <ul className="mt-6 space-y-3 text-sm text-foreground">
            {[
              "Nadie sabe dónde está el hosting ni las contraseñas",
              "Los plugins tienen meses sin actualizarse",
              "El programador anterior ya no contesta",
              "Tu sitio carga lento o el navegador dice “No seguro”",
            ].map((t) => (
              <li key={t} className="flex items-start gap-2">
                <span className="w-1.5 h-1.5 bg-primary mt-2 shrink-0" />
                {t}
              </li>
            ))}
          </ul>
          <p className="mt-6 text-sm text-foreground">
            Con mantenimiento profesional, tu sitio deja de ser un riesgo.
          </p>
        </div>
      </PageHero>

      <SplitSection
        bg="bg-white"
        title="El abandono sale más caro que el mantenimiento."
        text="Un sitio sin nadie a cargo se vuelve lento, inseguro y un día simplemente deja de funcionar. Cuidarlo cada mes cuesta menos que rescatarlo."
      >
        <div className="grid sm:grid-cols-2 gap-5">
          {whyCritical.map((s) => (
            <StatCard key={s.title} {...s} />
          ))}
        </div>
      </SplitSection>

      <Section bg="bg-neutral-100">
        <SectionHeader
          title="Servicios incluidos"
          text="Protección integral que mantiene tu sitio funcionando, sin que vuelva a depender de la buena voluntad de alguien."
        />
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {services.map((s) => (
            <IconCard key={s.title} {...s} />
          ))}
        </div>
      </Section>

      <Section bg="bg-white">
        <SectionHeader
          title="Lo que dicen nuestros clientes"
          text="Con nombre, apellido y sitio en línea. Puedes visitarlos."
        />
        <TestimonialsSlider items={testimonials} />
      </Section>

      <Section bg="bg-neutral-100">
        <SectionHeader title="Planes de mantenimiento y seguridad" text={descuentosMantenimiento} />
        <PlansTable plans={plans} />
        <CarruselPortafolio categoria="mantenimiento" className="mt-16" />
      </Section>

      <CtaBand
        bg="bg-white"
        title="No dejes que tu sitio se abandone otra vez"
        text="Cuéntanos en qué estado está tu sitio actual. Lo evaluamos y te ayudamos a elegir el plan correcto para tu empresa."
        priceLabel="Planes desde"
        price="$500 MXN / mes"
        cta="Quiero proteger mi sitio"
        href={whatsappLink("Hola, quisiera saber más sobre mantenimiento web")}
      />
    </>
  );
}
