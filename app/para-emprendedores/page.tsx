import type { Metadata } from "next";
import EmprendedoresContent from "./emprendedores-content";

export const metadata: Metadata = {
  alternates: { canonical: "/para-emprendedores" },
  title: "Página Web Corporativa para el Emprendedor Exitoso | Marmo Creativo",
  description:
    "Sitio web diseñado desde cero para negocios que ya funcionan y quieren verse así. $7,000 MXN, entrega en 3-4 semanas.",
};

export default function Page() {
  return <EmprendedoresContent />;
}