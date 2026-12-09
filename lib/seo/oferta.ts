export const WHATSAPP = "525523995604";

export const whatsappLink = (text: string) =>
  `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(text)}`;

export const faqsOferta = [
  {
    q: "¿De verdad mi página queda lista en 72 horas?",
    a: "Sí. Partimos de una estructura probada para tu giro y la adaptamos a tu marca, por eso podemos entregar rápido sin sacrificar calidad. El plazo corre desde que recibimos tu pago y tu información completa.",
  },
  {
    q: "¿Cuándo empieza a contar el tiempo?",
    a: "Las 72 horas hábiles empiezan cuando recibimos tu pago y tu información completa (el formulario de brief con logo, textos, fotos y datos de contacto). Si falta algo, te avisamos de inmediato para no perder tiempo.",
  },
  {
    q: "¿Qué incluyen los $3,500 MXN?",
    a: "Una página web profesional de una sola página, adaptada a celular, con botón de WhatsApp, formulario de contacto, alta u optimización de tu perfil de Google Maps, y el primer año de hosting y dominio .com incluidos.",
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
    a: "Depende del tipo de proyecto. Una página de una sola sección con estructura probada para tu giro cuesta desde $3,500 MXN; un sitio con varias secciones desde $5,000; un sitio corporativo a la medida desde $7,000; y proyectos de e-commerce o sistemas a medida se cotizan según el alcance.",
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
      "1 página con estructura probada para tu giro",
      "Entrega en 72 horas hábiles",
      "Alta u optimización de Google Maps",
      "Botón de WhatsApp y formulario",
      "Hosting + dominio .com el primer año",
      "Certificado SSL",
      "1 ronda de ajustes",
    ],
    cta: "Empezar con Express",
    href: "/empezar",
  },
  {
    name: "Express Plus",
    price: "$5,000",
    note: "Pago único · incluye hosting y dominio .com el primer año",
    lead: "Todo lo de Express, más:",
    items: ["Hasta 5 secciones", "Galería de fotos", "Blog básico", "SEO local básico", "Entrega en 5 días hábiles"],
    cta: "Quiero Express Plus",
    href: "/empezar?paquete=plus",
  },
  {
    name: "Sitio Corporativo",
    price: "$7,000",
    note: "Pago único · hosting y dominio se cotizan aparte",
    lead: "Diseñado desde cero:",
    items: [
      "Diseño original para tu empresa",
      "5 o más secciones",
      "Optimizado para velocidad y Google",
      "3 meses de soporte incluidos",
      "Entrega en 3-4 semanas",
    ],
    cta: "Ver Sitio Corporativo",
    href: "/paginas-web/sitio-corporativo",
  },
  {
    name: "Proyectos a medida",
    price: "$8,000+",
    note: "Se cotiza según el alcance",
    lead: "WordPress, tiendas y sistemas:",
    items: [
      "WordPress desde $8,000",
      "Tienda en línea desde $20,000",
      "Sistemas a medida",
      "Mantenimiento desde $800 + IVA al mes",
    ],
    cta: "Ver todos los servicios",
    href: "/paginas-web",
  },
];
