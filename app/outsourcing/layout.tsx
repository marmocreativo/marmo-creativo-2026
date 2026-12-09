import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Desarrollo Web en Marca Blanca para Agencias de Diseño | Marmo Creativo",
  description:
    "Desarrollamos en marca blanca lo que tu agencia diseña: sitios, tiendas, apps y automatizaciones. Tú cobras el proyecto completo. Más de 15 años de experiencia.",
  alternates: { canonical: "/outsourcing" },
};

export default function Layout({ children }: { children: React.ReactNode }) {
  return children;
}
