import type { Metadata } from "next";
import {
  Globe,
  Smartphone,
  Palette,
  ArrowRight,
  CircleCheckBig,
  ChevronRight,
  MessageCircle,
  Mail,
  Quote,
  Clock,
  ShieldCheck,
  MapPin,
  ListChecks,
  FileText,
  Check,
  Rocket,
} from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { Button } from "@/components/ui/button";
import { SiWhatsapp } from "@icons-pack/react-simple-icons";
import { HeroVideo } from "@/components/home/hero-video";
import { Faq } from "@/components/seo/faq";
import { TestimonialsSlider } from "@/components/home/testimonials-slider";
import { faqsOferta, paquetesWeb, whatsappLink } from "@/lib/seo/oferta";
import { testimonios } from "@/lib/testimonios";
import { giros } from "@/lib/seo/giros";
import { ciudades } from "@/lib/seo/ciudades";

export const metadata: Metadata = {
  title: "Página Web en 72 Horas desde $3,500 MXN | Marmo Creativo",
  description:
    "Tu página web profesional + perfil de Google Maps, lista en 72 horas. Precio fijo desde $3,500 MXN, hosting y dominio el primer año incluidos. Todo México.",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Página Web en 72 Horas desde $3,500 MXN | Marmo Creativo",
    description:
      "Tu página web profesional + perfil de Google Maps, lista en 72 horas. Precio fijo desde $3,500 MXN.",
    url: "/",
  },
};

const beneficios = [
  { icon: Globe, title: "Una página que da confianza", description: "Diseñada para tu giro, con tu logo, tus fotos y tus colores. Se ve bien en el celular, que es donde te van a ver." },
  { icon: MapPin, title: "Apareces en Google Maps", description: "Damos de alta o arreglamos tu perfil para que salgas cuando busquen “cerca de mí”." },
  { icon: MessageCircle, title: "Te escriben en un toque", description: "Botón de WhatsApp y formulario. Ningún cliente se queda con la duda." },
  { icon: ShieldCheck, title: "Hosting, dominio y candado SSL", description: "El primer año va incluido. Después renuevas en $1,500 MXN al año. Nada más." },
  { icon: Clock, title: "Lista en 72 horas hábiles", description: "Con tu información completa y tu pago, en 3 días hábiles tu página está en línea." },
  { icon: Rocket, title: "Una ronda de ajustes", description: "La revisas, nos mandas todos tus cambios juntos y los aplicamos antes de publicar." },
];

const condiciones = [
  { title: "Nos mandas todo de una vez", description: "Logo, fotos, servicios, horarios y datos de contacto. Es lo que más tiempo ahorra." },
  { title: "Estructura probada para tu giro", description: "Sabemos qué funciona para negocios como el tuyo y lo adaptamos a tu marca, tus fotos y tus textos." },
  { title: "El reloj arranca con tu pago", description: "Desde que confirmamos tu pago y tu información, cuentan las 72 horas hábiles." },
  { title: "Hablas con quien la hace", description: "Sin intermediarios. Quien te contesta el WhatsApp es quien diseña tu página." },
  { title: "Respuestas el mismo día", description: "Si tenemos una duda y nos respondes rápido, el plazo se mantiene." },
  { title: "Una ronda de ajustes", description: "Revisas, juntas tus cambios y los aplicamos antes de publicar." },
];

const tablaPrecios = paquetesWeb;



const statsAbout = [
  { value: "15+", unit: "años", description: "De experiencia en diseño gráfico y desarrollo web fullstack." },
  { value: "140+", unit: "clientes", description: "Negocios y empresas de todo México que ya confiaron en nosotros." },
  { value: "420+", unit: "proyectos", description: "Sitios, sistemas y materiales de diseño entregados." },
];



const serviciosLista = [
  { label: "Sitios corporativos", href: "/paginas-web/sitio-corporativo" },
  { label: "Tiendas en línea", href: "/paginas-web/ecommerce" },
  { label: "Sitios en WordPress", href: "/paginas-web/wordpress" },
  { label: "Sistemas a medida", href: "/paginas-web/cms-custom" },
  { label: "Software y automatizaciones", href: "/desarrollo-software" },
  { label: "Diseño gráfico e identidad", href: "/diseno-grafico" },
  { label: "Desarrollo para agencias", href: "/outsourcing" },
  { label: "Mantenimiento web", href: "/paginas-web/mantenimiento" },
];

const testimonials = testimonios;

export default function Page() {
  return (
    <>
      {/* Hero */}
      <section className="relative -mt-20 min-h-screen flex flex-col text-white overflow-hidden">
        <div
          className="absolute inset-0 -z-20 bg-cover bg-center"
          style={{ backgroundImage: "url('/images/hero_bg.jpg')" }}
        />
        <HeroVideo />
        <div className="absolute inset-0 -z-10 bg-gradient-to-r from-black/80 via-black/55 to-black/20" />
        <div className="absolute inset-x-0 bottom-0 h-1/3 -z-10 bg-gradient-to-t from-black/70 to-transparent" />

        <div className="flex-1 flex items-center pt-28 pb-12">
          <div className="max-w-7xl mx-auto px-6 w-full">
            <p className="text-xs sm:text-sm font-medium tracking-wide text-white/80 mb-4 sm:mb-6">
              Hosting y dominio el primer año incluidos · Precio fijo
            </p>

            <h1 className="text-5xl sm:text-6xl md:text-7xl lg:text-8xl font-semibold leading-[1.02] tracking-tight max-w-4xl">
              Tu página web lista en 72 horas.
            </h1>

            <p className="mt-6 sm:mt-8 text-lg sm:text-xl text-white/85 max-w-xl leading-relaxed">
              Página profesional + perfil de Google Maps por{" "}
              <strong className="text-white">$3,500 MXN</strong>, pago único. La diseña y la publica
              Manuel Marmolejo, diseñador con 15 años de oficio. Hablas directo con él, no con un call center.
            </p>

            <div className="mt-8 sm:mt-10 flex flex-col sm:flex-row sm:items-center gap-4 sm:gap-6">
              <Link
                href="/empezar"
                className="inline-flex items-center justify-center gap-3 bg-white text-black px-7 py-4 text-base font-medium hover:bg-white/90 transition-colors w-full sm:w-auto"
              >
                Quiero mi página esta semana
                <ChevronRight className="w-4 h-4" />
              </Link>
              <a
                href={whatsappLink("Hola, quiero mi página web en 72 horas")}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 text-sm text-white/80 hover:text-white transition-colors"
              >
                <SiWhatsapp className="w-4 h-4" />
                O escríbenos por WhatsApp
              </a>
            </div>
          </div>
        </div>

        {/* Franja de confianza */}
        <div className="border-t border-white/15 bg-black/30 backdrop-blur-sm">
          <div className="max-w-7xl mx-auto px-6 py-6 flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-8 text-xs font-medium tracking-[0.2em] uppercase text-white/70">
              <span>+140 negocios en todo México</span>
              <span>15 años diseñando y programando</span>
            </div>
            <a
              href="#testimonios"
              className="inline-flex items-center justify-center border border-white/70 px-5 py-3 text-sm font-medium hover:bg-white hover:text-black transition-colors"
            >
              Ver lo que opinan
            </a>
          </div>
        </div>
      </section>

            {/* Oferta */}
      <section id="oferta" className="relative py-20 md:py-28 bg-neutral-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
          {/* Columna izquierda */}
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
              <MapPin className="w-5 h-5 text-primary" />
              Qué recibes
            </div>
            <h2 className="text-4xl md:text-5xl font-light leading-tight text-foreground mb-6">
              Todo para que te encuentren,
              <br />
              por $3,500
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Antes de llamarte, tus clientes te buscan en Google. Si no apareces, le llaman al de junto.
              Te entregamos página y perfil de Google Maps listos en 72 horas hábiles, por un precio fijo.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-8">
              <strong className="text-foreground font-semibold">$3,500 MXN</strong>, pago único. El primer
              año de hosting y dominio .com corre por nuestra cuenta.
            </p>
            <Link
              href="/empezar"
              className="inline-flex items-center gap-3 bg-foreground text-background px-7 py-4 text-base font-medium hover:opacity-90 transition-opacity"
            >
              Empezar mi página
              <ChevronRight className="w-4 h-4" />
            </Link>
            <p className="mt-4 text-sm text-muted-foreground">
              El reloj de las 72 horas empieza con tu pago y tu información completa.
            </p>
          </div>

          {/* Columna derecha: cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {beneficios.map((b) => (
              <div
                key={b.title}
                className="rounded-xl border border-border bg-white p-6 md:p-7 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <b.icon className="w-6 h-6 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="text-xl font-light text-foreground mb-2">{b.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{b.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


            {/* Cómo funciona */}
      <section className="relative py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] gap-12 lg:gap-16 items-start">
          {/* Columna izquierda */}
          <div className="lg:sticky lg:top-28">
            <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
              <Clock className="w-5 h-5 text-primary" />
              Cómo es posible
            </div>
            <h2 className="text-4xl md:text-5xl font-light leading-tight text-foreground mb-6">
              ¿Por qué 3 días
              <br />
              y no 3 semanas?
            </h2>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Porque no empezamos en blanco. Para cada giro ya tenemos una estructura probada: qué
              secciones van, en qué orden y qué necesita ver tu cliente para escribirte. Sobre esa base
              ponemos tu marca, tus fotos y tus servicios. ¿Necesitas algo diseñado desde cero? Para eso
              está el Sitio Corporativo.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed mb-4">
              Así el tiempo se va en lo que importa, que tu página se vea como tu negocio, y no en
              reinventar un menú. De ti solo necesitamos tu información completa y tu pago; con eso
              arrancan las 72 horas hábiles.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Si falta algo, te avisamos de inmediato para no perder tiempo.
            </p>
          </div>

          {/* Columna derecha: cards */}
          <div className="grid sm:grid-cols-2 gap-5">
            {condiciones.map((c) => (
              <div
                key={c.title}
                className="rounded-xl border border-border bg-white p-6 md:p-7 hover:shadow-lg hover:-translate-y-0.5 transition-all"
              >
                <ListChecks className="w-6 h-6 text-primary mb-4" strokeWidth={1.5} />
                <h3 className="text-xl font-light text-foreground mb-2">{c.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{c.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


            {/* Precios resumen */}
      <section className="relative py-20 md:py-28 bg-neutral-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid lg:grid-cols-2 gap-8 lg:gap-16 mb-12 items-end">
            <div>
              <div className="flex items-center gap-2 text-sm text-muted-foreground mb-5">
                <FileText className="w-5 h-5 text-primary" />
                Precios fijos
              </div>
              <h2 className="text-4xl md:text-5xl font-light leading-tight text-foreground">
                Pagas una vez.
                <br />
                Sin mensualidades.
              </h2>
            </div>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Express y Express Plus incluyen el primer año de hosting y dominio .com. Después renuevas
              una vez al año: $1,500 MXN (.com) o $2,000 MXN (.com.mx / .mx). Si tu negocio crece,
              ampliamos tu página y te descontamos lo que ya pagaste.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-4 rounded-xl border border-foreground/80 bg-white overflow-hidden divide-y md:divide-y-0 md:divide-x divide-foreground/80 [&>*:nth-child(n+3)]:md:border-t [&>*:nth-child(n+3)]:md:border-foreground/80 lg:[&>*:nth-child(n+3)]:border-t-0">
            {tablaPrecios.map((p) => (
              <div key={p.name} className="flex flex-col">
                <div className="flex items-center gap-3 bg-neutral-100 border-b border-foreground/80 px-6 py-5 min-h-[76px]">
                  <h3 className="text-xl font-light text-foreground">{p.name}</h3>
                  {p.badge && (
                    <span className="rounded-full bg-primary text-white text-xs font-semibold px-3 py-1">
                      {p.badge}
                    </span>
                  )}
                </div>

                <div className="flex flex-col flex-1 px-6 py-6">
                  <div className="text-5xl font-light text-foreground">
                    {p.price}
                    <span className="ml-2 text-base text-muted-foreground">{p.unit ?? "MXN"}</span>
                  </div>
                  <p className="mt-2 text-xs text-muted-foreground min-h-[32px]">{p.note}</p>

                  <p className="mt-6 mb-4 text-sm text-foreground">{p.lead}</p>
                  <ul className="space-y-3 flex-1">
                    {p.items.map((item) => (
                      <li key={item} className="flex items-start gap-3 text-sm text-muted-foreground">
                        <Check className="w-4 h-4 text-primary shrink-0 mt-0.5" strokeWidth={2.5} />
                        {item}
                      </li>
                    ))}
                  </ul>

                  <Link
                    href={p.href}
                    className={`mt-8 inline-flex items-center justify-center gap-2 px-5 py-3 text-sm font-medium transition-colors ${
                      p.badge
                        ? "bg-foreground text-background hover:opacity-90"
                        : "border border-foreground/70 text-foreground hover:bg-foreground hover:text-background"
                    }`}
                  >
                    {p.cta}
                    <ChevronRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            ))}
          </div>

          <p className="mt-6 text-sm text-muted-foreground">
            Renovación anual de hosting + dominio: $1,500 MXN (.com) · $2,000 MXN (.com.mx / .mx).{" "}
            <Link href="/precios" className="text-primary underline underline-offset-4">
              Ver comparativa completa y preguntas frecuentes
            </Link>
          </p>
        </div>
      </section>


      {/* Acerca de */}
      <section className="relative py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-start gap-8 md:gap-12">
            <Image
              src="/images/avatar.jpg"
              alt="Manuel Marmolejo, fundador de Marmo Creativo"
              width={160}
              height={160}
              className="w-28 h-28 md:w-40 md:h-40 rounded-full object-cover shrink-0"
            />
            <p className="text-3xl md:text-5xl font-light leading-[1.2] max-w-4xl">
              <span className="text-foreground">Detrás de Marmo Creativo estoy yo, Manuel Marmolejo. </span>
              <span className="text-foreground/40">
                Soy diseñador gráfico y programador, y llevo más de 15 años haciendo sitios, sistemas y
                marcas para empresas de todos los tamaños. Cuando me escribes, te contesto yo. Cuando hay
                que hacer un cambio, lo hago yo.
              </span>
            </p>
          </div>

          <div className="mt-16 md:mt-24 flex flex-col sm:flex-row sm:justify-between gap-2 text-xs tracking-[0.15em] uppercase text-muted-foreground">
            <span>Trato directo · Precios fijos · Plazos que se cumplen</span>
            <span>Desde 2025 como Marmo Creativo</span>
          </div>
          <div className="mt-4 border-t border-border" />

          <div className="grid md:grid-cols-3 md:divide-x divide-border">
            {statsAbout.map((s, i) => (
              <div key={s.value} className="py-10 md:px-8 first:md:pl-0 last:md:pr-0">
                <span className="text-xs text-muted-foreground">0{i + 1}</span>
                <div className="mt-10 md:mt-16 text-6xl md:text-7xl font-light text-foreground">
                  {s.value}
                  <span className="ml-3 text-lg text-muted-foreground">{s.unit}</span>
                </div>
                <p className="mt-4 text-sm text-muted-foreground max-w-xs">{s.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>


      {/* Servicios */}
      <section id="servicios" className="relative py-24 md:py-32 bg-stone-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid lg:grid-cols-[minmax(0,2fr)_minmax(0,7fr)_minmax(0,2fr)] gap-10 lg:gap-12 items-center">
          <p className="text-sm text-muted-foreground max-w-[14rem]">
            ¿Tu proyecto es más grande? También hacemos:
          </p>

          <ul className="space-y-1 md:space-y-2">
            {serviciosLista.map((s) => (
              <li key={s.href}>
                <Link
                  href={s.href}
                  className="block text-3xl md:text-5xl font-light leading-tight tracking-tight text-foreground md:text-foreground/30 hover:text-foreground transition-colors"
                >
                  {s.label}
                </Link>
              </li>
            ))}
          </ul>

          <div className="lg:self-end">
            <Link
              href="/paginas-web"
              className="inline-flex items-center gap-3 border border-foreground/60 px-5 py-3 text-sm font-medium hover:bg-foreground hover:text-background transition-colors"
            >
              Ver todos los servicios
              <ChevronRight className="w-4 h-4" />
            </Link>
          </div>
        </div>
      </section>


      {/* Testimonios */}
      <section id="testimonios" className="relative py-20 md:py-28 bg-white overflow-hidden">
        <div className="max-w-7xl mx-auto px-6">
          <div className="mb-12 md:mb-16 max-w-3xl">
            <h2 className="text-4xl md:text-5xl font-light leading-tight text-foreground mb-4">
              Lo que dicen quienes ya trabajaron con nosotros
            </h2>
            <p className="text-lg text-muted-foreground">
              Con nombre, apellido y sitio en línea. Puedes visitarlos.
            </p>
          </div>
          <TestimonialsSlider items={testimonials} />
        </div>
      </section>


      <section className="relative py-20 md:py-28 bg-neutral-100 overflow-hidden">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-10">
          {[
            {
              title: "Página web para tu giro",
              rows: giros.map((g) => ({ label: g.titulo, href: `/pagina-web-para/${g.slug}` })),
            },
            {
              title: "Atendemos tu ciudad",
              rows: ciudades.map((c) => ({ label: c.nombre, href: `/pagina-web/${c.slug}` })),
            },
          ].map((table) => (
            <div key={table.title} className="rounded-xl border border-foreground/80 bg-white overflow-hidden">
              <div className="bg-neutral-100 border-b border-foreground/80 px-6 py-5">
                <h2 className="text-xl font-light text-foreground">{table.title}</h2>
              </div>
              <ul className="divide-y divide-border">
                {table.rows.map((r) => (
                  <li key={r.href}>
                    <Link
                      href={r.href}
                      className="group flex items-center justify-between px-6 py-4 text-foreground hover:bg-neutral-50 transition-colors"
                    >
                      <span>{r.label}</span>
                      <ChevronRight className="w-4 h-4 text-muted-foreground group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>


      <Faq items={faqsOferta} />

    </>
  );
}