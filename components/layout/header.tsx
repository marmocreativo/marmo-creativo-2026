"use client";

import Link from "next/link";
import Image from "next/image";
import { useEffect, useState } from "react";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from "@/components/ui/sheet";
import { NavDropdown } from "./nav-dropdown";
import { UserAccess } from "./user-access";

const rapidoItems = [
  { label: "Página Express en 72 h", href: "/empezar" },
  { label: "Express Plus", href: "/empezar?paquete=plus" },
  { label: "Precios", href: "/precios" },
  { label: "Todas las páginas web", href: "/paginas-web" },
];

const aLaMedidaItems = [
  { label: "Sitio Corporativo", href: "/paginas-web/sitio-corporativo" },
  { label: "WordPress", href: "/paginas-web/wordpress" },
  { label: "Tienda en línea", href: "/paginas-web/ecommerce" },
  { label: "Sistemas a medida", href: "/paginas-web/cms-custom" },
  { label: "Mantenimiento", href: "/paginas-web/mantenimiento" },
];

const otrosServiciosItems = [
  { label: "Diseño gráfico", href: "/diseno-grafico" },
  { label: "Desarrollo de software", href: "/desarrollo-software" },
  { label: "Outsourcing para agencias", href: "/outsourcing" },
  { label: "Creador con IA (hazlo tú)", href: "/creador-de-sitios-web" },
];

const herramientasItems = [
  { label: "Generador QR", href: "/herramientas/generador-qr" },
  { label: "Botón WhatsApp", href: "/herramientas/boton-whatsapp" },
  { label: "Paleta de Colores", href: "/herramientas/paleta-colores" },
];

const grupos = [
  { label: "Página en 72 h", items: rapidoItems },
  { label: "A la medida", items: aLaMedidaItems },
  { label: "Otros servicios", items: otrosServiciosItems },
];

const enlaces = [
  { label: "Portafolio", href: "/portafolio" },
  { label: "Blog", href: "/blog" },
];

export function Header() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll);
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`sticky top-0 z-50 w-full transition-colors duration-300 ${
        scrolled
          ? "bg-black/90 backdrop-blur text-white border-b border-white/10"
          : "bg-transparent text-white"
      }`}
    >
      <div className="max-w-7xl mx-auto flex items-center justify-between h-20 px-6 gap-6">
        {/* Izquierda: logo + navegación */}
        <div className="flex items-center gap-6 xl:gap-10">
          <Link href="/" className="flex items-center">
            <Image
              src="/images/logo.svg"
              alt="Marmo Creativo"
              width={140}
              height={40}
              className="h-9 w-auto"
              priority
            />
          </Link>

          <nav className="hidden xl:flex items-center gap-7">
            {grupos.map((g) => (
              <NavDropdown key={g.label} label={g.label} items={g.items} />
            ))}
            {enlaces.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors"
              >
                {link.label}
              </Link>
            ))}
            <NavDropdown label="Herramientas" items={herramientasItems} />
          </nav>
        </div>

        {/* Derecha: WhatsApp + CTA (desktop) y hamburguesa (móvil) */}
        <div className="flex items-center justify-end gap-2">
          <div className="hidden xl:flex items-center gap-6">
            <a
              href="https://wa.me/525523995604"
              target="_blank"
              rel="noopener noreferrer"
              className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors"
            >
              WhatsApp
            </a>
            <UserAccess className="whitespace-nowrap text-sm font-medium text-white/90 hover:text-white transition-colors" />
            <Link
              href="/empezar"
              className="whitespace-nowrap bg-white text-black px-5 py-2.5 text-sm font-medium hover:bg-white/90 transition-colors"
            >
              Mi página en 72 h
            </Link>
          </div>

          <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
            <SheetTrigger asChild>
              <Button variant="secondary" size="icon" className="xl:hidden">
                <Menu className="h-6 w-6" />
                <span className="sr-only">Abrir menú</span>
              </Button>
            </SheetTrigger>
            <SheetContent side="right" className="w-72">
              <SheetHeader>
                <SheetTitle>
                  <Image
                    src="/images/logo.svg"
                    alt="Marmo Creativo"
                    width={120}
                    height={36}
                    className="h-9 w-auto"
                  />
                </SheetTitle>
              </SheetHeader>

              <nav className="flex min-h-0 flex-1 flex-col gap-1 overflow-y-auto overscroll-contain px-4 pb-6">
                {[...grupos, { label: "Herramientas", items: herramientasItems }].map((g, i) => (
                  <div key={g.label} className="flex flex-col gap-1">
                    {i > 0 && g.label === "Herramientas" && (
                      <>
                        {enlaces.map((link) => (
                          <Link
                            key={link.href}
                            href={link.href}
                            onClick={() => setMobileOpen(false)}
                            className="rounded-md px-3 py-2 text-sm font-medium hover:bg-muted transition-colors"
                          >
                            {link.label}
                          </Link>
                        ))}
                        <div className="h-px bg-border my-2" />
                      </>
                    )}
                    <span className="text-xs font-semibold text-muted-foreground mt-2 mb-1">{g.label}</span>
                    {g.items.map((item) => (
                      <Link
                        key={item.href}
                        href={item.href}
                        onClick={() => setMobileOpen(false)}
                        className="rounded-md px-3 py-2 text-sm hover:bg-muted transition-colors"
                      >
                        {item.label}
                      </Link>
                    ))}
                    {g.label !== "Herramientas" && <div className="h-px bg-border my-2" />}
                  </div>
                ))}

                <div className="h-px bg-border my-2" />

                <div className="flex flex-col gap-2 mt-2">
                  <Link
                    href="/empezar"
                    onClick={() => setMobileOpen(false)}
                    className="bg-black text-white px-5 py-3 text-sm font-medium text-center hover:bg-black/90 transition-colors"
                  >
                    Mi página en 72 h
                  </Link>
                  <UserAccess
                    onClick={() => setMobileOpen(false)}
                    className="border border-black/60 px-5 py-3 text-sm font-medium text-center hover:bg-black hover:text-white transition-colors"
                  />
                  <a
                    href="https://wa.me/525523995604"
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={() => setMobileOpen(false)}
                    className="border border-black/60 px-5 py-3 text-sm font-medium text-center hover:bg-black hover:text-white transition-colors"
                  >
                    WhatsApp
                  </a>
                </div>
              </nav>
            </SheetContent>
          </Sheet>
        </div>
      </div>
    </header>
  );
}