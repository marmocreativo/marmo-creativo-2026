// Categorías del portafolio = servicios que ofrece el sitio. `seccion` es la página del servicio
// que muestra el carrusel de esa categoría. Para agregar un servicio nuevo, basta una línea aquí.
export const CATEGORIAS_PORTAFOLIO = [
    { slug: "landing-pages", nombre: "Express", seccion: "/paginas-web/express" },
    { slug: "sitio-corporativo", nombre: "Express Plus", seccion: "/paginas-web/express-plus" },
    { slug: "wordpress", nombre: "WordPress", seccion: "/paginas-web/wordpress" },
    { slug: "ecommerce", nombre: "Tienda en línea", seccion: "/paginas-web/ecommerce" },
    { slug: "cms-custom", nombre: "A medida", seccion: "/paginas-web/a-medida" },
    { slug: "mantenimiento", nombre: "Mantenimiento y Seguridad", seccion: "/paginas-web/mantenimiento" },
    { slug: "desarrollo-software", nombre: "Desarrollo de Software", seccion: "/desarrollo-software" },
    { slug: "diseno-grafico", nombre: "Diseño Gráfico", seccion: "/diseno-grafico" },
    { slug: "outsourcing", nombre: "Outsourcing Creativo", seccion: "/outsourcing" },
] as const

export const SLUGS_CATEGORIA: string[] = CATEGORIAS_PORTAFOLIO.map((c) => c.slug)

export const ETIQUETAS_CATEGORIA: Record<string, string> = Object.fromEntries(
    CATEGORIAS_PORTAFOLIO.map((c) => [c.slug, c.nombre]),
)

// Las seis categorías de "Páginas web", para el índice de esa sección.
export const CATEGORIAS_WEB: string[] = SLUGS_CATEGORIA.slice(0, 6)
