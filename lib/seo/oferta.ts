export const WHATSAPP = "525523995604";

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const faqsOferta = [
  {
    q: "¿De verdad mi página queda lista en 72 horas?",
    a: "Sí. Es una sola página, la diseña una sola persona y el proceso es claro, por eso podemos entregar rápido sin usar plantillas. El plazo corre desde que recibimos tu pago y tu información completa.",
  },
  {
    q: "¿Cuándo empieza a contar el tiempo?",
    a: "Las 72 horas hábiles empiezan cuando recibimos tu pago y tu información completa (el formulario de brief con logo, textos, fotos y datos de contacto). Si falta algo, te avisamos de inmediato para no perder tiempo.",
  },
  {
    q: "¿Qué incluyen los $3,500 MXN?",
    a: "Una página web diseñada a la medida de tu negocio (sin plantillas ni IA), adaptada a celular, con botón de WhatsApp, formulario de contacto, alta u optimización de tu perfil de Google Maps, y el primer año de hosting y dominio .com incluidos.",
  },
  {
    q: "¿Qué pasa si no me gusta el resultado?",
    a: "Incluimos una ronda de cambios sin costo. Si después de eso no estás conforme, hablamos y buscamos una solución justa antes de que pagues la entrega final.",
  },
  {
    q: "¿El dominio es mío?",
    a: "Sí. El dominio se registra a tu nombre y es tuyo. Nosotros lo administramos junto con el hosting para que no tengas que preocuparte por nada técnico.",
  },
  {
    q: "¿Cuánto cuesta renovar después del primer año?",
    a: "Hosting + dominio .com cuesta $1,500 MXN al año. Si prefieres .com.mx o .mx, son $2,000 MXN al año. Sin cargos escondidos.",
  },
  {
    q: "¿Atienden en mi ciudad?",
    a: "Atendemos a todo México. Trabajamos 100% en línea por WhatsApp y videollamada, con el mismo precio y el mismo tiempo de entrega sin importar dónde estés.",
  },
];

export const faqsPrecios = [
  {
    q: "¿Cuánto cuesta una página web en México?",
    a: "Depende de lo que necesites. Una página de una sección (Express) cuesta $3,500 MXN; un sitio de hasta 5 secciones (Express Plus) $5,000; un sitio en WordPress que tú actualizas, desde $6,000; y un sitio con funciones programadas a la medida se cotiza según el alcance.",
  },
  {
    q: "¿Hay mensualidades?",
    a: "No hay mensualidades. Pagas la página una vez y el primer año de hosting y dominio .com viene incluido. Después, la renovación es anual: $1,500 MXN (.com) o $2,000 MXN (.com.mx / .mx).",
  },
  {
    q: "¿Cómo se paga?",
    a: "Por transferencia o depósito. Te mandamos los datos por WhatsApp. Las 72 horas empiezan a contar al recibir tu pago y tu información completa.",
  },
  {
    q: "¿Puedo pasar de Express a un paquete más grande después?",
    a: "Sí. Si tu negocio crece, ampliamos tu página y te descontamos lo que ya pagaste por la base.",
  },
  {
    q: "¿Qué NO incluye la Página Express?",
    a: "No incluye tienda en línea, sistema de reservas a medida, redacción de textos desde cero ni sesión de fotos. Si lo necesitas, lo cotizamos aparte o te recomendamos el paquete adecuado.",
  },
];

// Paquetes de páginas web. Los usan el home y /precios: editar solo aquí para que no se desalineen.
export type PaqueteWeb = {
  name: string;
  badge?: string;
  price: string;
  unit?: string; // "MXN" por defecto
  note: string;
  lead: string;
  items: string[];
  cta: string;
  href: string;
};

export const paquetesWeb: PaqueteWeb[] = [
  {
    name: "Express",
    badge: "Más popular",
    price: "$3,500",
    note: "Pago único · incluye hosting y dominio .com el primer año",
    lead: "Qué incluye:",
    items: [
      "1 página diseñada a la medida, sin plantillas ni IA",
      "Entrega en 72 horas hábiles",
      "Alta u optimización de Google Maps",
      "Botón de WhatsApp y formulario",
      "Hosting + dominio .com el primer año",
      "Certificado SSL",
      "1 ronda de ajustes",
    ],
    cta: "Ver Express",
    href: "/paginas-web/express",
  },
  {
    name: "Express Plus",
    price: "$5,000",
    note: "Pago único · incluye hosting y dominio .com el primer año",
    lead: "Todo lo de Express, más:",
    items: ["Hasta 5 secciones con contacto", "Galería de fotos", "Blog básico", "SEO local básico", "Entrega en 5 días hábiles"],
    cta: "Ver Express Plus",
    href: "/paginas-web/express-plus",
  },
  {
    name: "WordPress",
    price: "$6,000",
    note: "Desde · hosting y dominio se cotizan aparte",
    lead: "Para actualizarlo tú mismo:",
    items: [
      "Plantilla de WordPress personalizada con tu marca",
      "Editas textos, fotos y blog sin programar",
      "Capacitación incluida",
      "3 meses de soporte",
      "Entrega en 4 semanas",
    ],
    cta: "Ver WordPress",
    href: "/paginas-web/wordpress",
  },
  {
    name: "A medida",
    price: "Cotización",
    unit: "",
    note: "Según las funciones que necesites",
    lead: "Funciones programadas desde cero:",
    items: [
      "Diseño personalizado",
      "Citas, cotizadores, áreas de clientes o paneles",
      "Programado desde cero para tu negocio",
      "12 meses de soporte",
    ],
    cta: "Ver A medida",
    href: "/paginas-web/a-medida",
  },
];

// Mantenimiento y Seguridad. Sin plazo forzoso; descuento por pago adelantado.
export const descuentosMantenimiento = "Sin plazo forzoso. Paga 6 meses y te regalamos 1; paga el año completo y te regalamos 2.";

export const planesMantenimiento = [
  {
    name: "Esencial",
    price: "$500",
    unit: "MXN + IVA / mes",
    lead: "Lo mínimo para que tu sitio no quede a la deriva",
    items: ["Backup semanal automático", "Actualizaciones de seguridad", "Monitoreo 24/7 de caídas", "Soporte por correo"],
    cta: "Contratar",
    href: whatsappLink("Hola, me interesa el plan Esencial de mantenimiento"),
    external: true,
  },
  {
    name: "Activo",
    badge: "Más elegido",
    price: "$1,500",
    unit: "MXN + IVA / mes",
    lead: "Mantenimiento constante para sitios con movimiento",
    items: ["Backup diario automático", "Actualizaciones completas", "Soporte por WhatsApp", "Hasta 5 cambios al mes"],
    cta: "Contratar",
    href: whatsappLink("Hola, me interesa el plan Activo de mantenimiento"),
    external: true,
    featured: true,
  },
  {
    name: "Total",
    price: "$2,800",
    unit: "MXN + IVA / mes",
    lead: "Para sitios que no pueden caerse ni un día",
    items: [
      "Backup diario + versionado",
      "Actualizaciones inmediatas",
      "Protección y parches express contra ataques con IA",
      "Soporte prioritario",
      "Cambios ilimitados",
    ],
    cta: "Contratar",
    href: whatsappLink("Hola, me interesa el plan Total de mantenimiento"),
    external: true,
  },
];
