# Auditoría de mensaje y copy — marmo-creativo.com

Fecha: 8 dic 2026 · Revisión del código (`app/`, `components/`, `lib/seo/`) y de producción.

> **Resumen en 4 líneas**
> 1. Técnicamente el sitio funciona: todas las páginas responden y el contenido de producción es igual al del repo.
> 2. El problema es que el sitio vende **tres negocios distintos con tres voces distintas** (Express barato y rápido, agencia "a la medida" premium y una herramienta de IA) y **cada página ataca lo que vende otra**.
> 3. Hay **precios, tiempos y cifras que se contradicen** entre páginas, y varias afirmaciones no se pueden sostener (98 % de satisfacción, 90 % de uptime "garantizado", account manager dedicado…).
> 4. El tono "hecho con IA" viene de fórmulas repetidas: *"No son maquetas ni plantillas de muestra"*, *"No es X, es Y"*, *"¿Listo para…?"*, *"sin atajos"*, *"el tiempo justo"*, *"a la altura de"*.

---

## 1. Mapa del sitio (como está hoy)

```
/                         Home → vende Página Express 72 h ($3,500)
├── /empezar              Formulario → WhatsApp (solo menciona Express)
├── /precios              Tabla Express · Express Plus · Corporativo · A medida + comparativa vs Wix/agencia
├── /paginas-web          "Hub" de servicios web (NO muestra Express en la tabla, solo en una nota)
│   ├── /landing-pages    $5,000 · 2 semanas · sin hosting
│   ├── /sitio-corporativo $7,000 · 3-4 semanas · "empresas grandes"
│   ├── /wordpress        $8,000 · 4 semanas
│   ├── /ecommerce        $20,000 · 5-6 semanas
│   ├── /cms-custom       Cotización · 12 meses soporte
│   └── /mantenimiento    $800 / $1,500 / $2,800 + IVA al mes
├── /creador-de-sitios-web  Herramienta IA "hazlo tú" (por invitación)
├── /desarrollo-software  Apps móviles, escritorio, web, automatizaciones ($25k–$55k)
├── /diseno-grafico       Branding desde $3,000 · redes $2,200–$7,000/mes
├── /outsourcing          Marca blanca para agencias (comisiones 20-25 %)
├── /para-emprendedores   ⚠ Huérfana: no está en el menú, solo en el footer. Vende el MISMO Corporativo de $7,000
├── /portafolio           Desde base de datos
├── /blog
├── /herramientas         QR, botón WhatsApp, paleta de colores
├── /pagina-web-para/[giro]   dentistas, restaurantes, abogados, estéticas (SEO, venden Express)
└── /pagina-web/[ciudad]      CDMX, Guadalajara, Monterrey, Puebla (SEO, venden Express)
```

**Lectura rápida:** el home, /precios, /empezar, giros y ciudades hablan como *producto rápido y accesible*. Las páginas de servicio, /para-emprendedores y /outsourcing hablan como *agencia premium*. /creador habla como *startup de IA*. El visitante que brinca entre dos de ellas recibe mensajes opuestos.

---

## 2. Contradicciones encontradas

### 2.1 La gran contradicción: plantilla vs. a la medida vs. IA

| Dónde | Qué dice |
|---|---|
| Home, tarjeta "Plantilla probada por giro" | "No diseñamos desde cero: adaptamos una estructura que ya funciona." |
| Home, sección "Acerca de" (misma página) | "…te da trato directo y **diseño a medida**." |
| Precios, Express | "1 página con **plantilla** de tu giro" |
| Landing pages | "Tus servicios… **no textos de plantilla**" · "No son maquetas ni **plantillas** de muestra" |
| Para emprendedores (metadata) | "Sitio web corporativo a la medida, **sin plantillas ni IA genérica**" |
| Para emprendedores (hero) | "…si tu página parece sacada de un constructor gratuito o de **una plantilla con IA genérica**, le estás mandando el mensaje equivocado" |
| Para emprendedores | "Construido con tecnología moderna, **no con 'armadores' automáticos**" |
| Creador de sitios con IA | "**La IA diseña** 3 versiones de tu página" |

👉 Literalmente una página le dice al cliente que lo que vendes en otra página es malo. Esto es lo que la gente percibe como "confuso".

### 2.2 Precios y paquetes que se pisan

| Problema | Detalle |
|---|---|
| Dos productos de $5,000 distintos | **Express Plus** $5,000 · 5 días · hasta 5 secciones · **incluye** hosting. **Landing Page** $5,000 · 2 semanas · 1 sola página · **no incluye** hosting. Por el mismo dinero, uno da más en menos tiempo. Nadie elegiría Landing. |
| "Más popular / Más elegido" cambia | En home y precios el destacado es Express. En /paginas-web el destacado es Corporativo y Express ni aparece en la tabla. |
| "Proyectos a medida $8,000+" | Mete en la misma caja WordPress ($8,000) y e-commerce ($20,000). El "$8,000+" hace creer que una tienda cuesta eso. |
| Diseño gráfico | Hero: "Redes sociales **desde $1,500/mes**". Tabla: el plan más barato es **$2,200**. Además los 3 planes de redes no dicen qué incluyen (no tienen lista de items). |
| IVA | Solo mantenimiento dice "+ IVA". En el resto no se sabe si el precio lo incluye. |
| Express Plus → /empezar | El botón "Quiero Express Plus" lleva al formulario que manda el mensaje "quiero mi **Página Express** en 72 horas". |

### 2.3 Tiempos que no cuadran

| Servicio | Página A | Página B |
|---|---|---|
| Sitio corporativo | 3-4 semanas (/sitio-corporativo, /precios) | **2-3 semanas** (/para-emprendedores, FAQ: "¿En verdad lo entregan en 2-3 semanas?") |
| Landing: soporte | Bullet: "**2 meses** de soporte" | Tarjeta de stats: "**3** meses de soporte sin costo" |
| App móvil | **15-30 días** (/desarrollo-software) | **6-12 semanas** (/outsourcing) |
| App de escritorio | **20-40 días** (/desarrollo-software) | **4-10 semanas** (/outsourcing) |
| Proyectos a medida | 4-6 semanas (/precios) | e-commerce 5-6 semanas, CMS "según alcance" |

### 2.4 Cifras inconsistentes o difíciles de sostener

| Cifra | Dónde | Problema |
|---|---|---|
| 420+ proyectos | Home | En /outsourcing dice **300+** |
| 98 % satisfacción | /outsourcing (2 veces) | Sin fuente. Suena inventado. |
| **90 % uptime garantizado** | /mantenimiento | 90 % = tu sitio caído **36 días al año**. Es un número que juega en contra. Lo normal es 99.9 %. |
| 30K sitios hackeados diarios | /mantenimiento | Sin fuente. |
| 70 % ahorro / 50 % menos tiempo / 90 % código reutilizable | /desarrollo-software | Sin fuente; suena a folleto genérico. |
| "Equipo dedicado exclusivo", "Account manager dedicado", "Soporte 24/7", "Exclusividad territorial" | /outsourcing | Contradice "Una persona al frente de tu proyecto" del home. Si alguien lo contrata y descubre que eres tú solo, pierdes confianza. |
| "Respuesta en 2 horas" | /outsourcing | ¿Lo puedes cumplir siempre? |
| "Empresas grandes" | Corporativo ($7,000) y Mantenimiento | Una empresa grande no compra un sitio de $7,000; y el mismo producto se vende en /para-emprendedores al "emprendedor exitoso". |

### 2.5 Testimonios reciclados con otra historia

Los mismos 3 testimonios (Capetillo, Genetic Lab, TOEIC) aparecen en el home **y** en /mantenimiento bajo el título "**Empresas que rescatamos**". Pero los testimonios hablan de rediseño y SEO, no de rescate ni mantenimiento. Capetillo además es el caso estrella de /para-emprendedores y aparece en /wordpress. Usar el mismo caso para todo resta credibilidad.

### 2.6 Navegación

- El menú "Páginas Web" tiene **10 opciones** (Precios, Express, Todos los paquetes, Landing, Corporativo, WordPress, E-commerce, CMS, Mantenimiento, Creador IA). Demasiadas para elegir.
- "CMS Custom" (menú) / "CMS a medida" (footer) / "CMS Personalizado" (tabla) / "CMS y sistemas web a medida" (home): 4 nombres para lo mismo.
- /para-emprendedores no está en el menú.
- El Creador con IA está dentro de "Páginas Web" como si fuera un paquete más.

### 2.7 Frases que "huelen a IA"

No es que estén mal escritas: es que son **fórmulas** que se repiten página tras página.

| Fórmula | Veces aprox. | Ejemplos |
|---|---|---|
| "No son maquetas ni plantillas de muestra. Son…" | 6 | landing, corporativo, wordpress, ecommerce, cms, mantenimiento, home |
| "X reales. Y reales." | 6 | "Negocios reales. Resultados reales." "Tiendas reales. Ventas reales." "Empresas reales. Estructuras reales." |
| "No es X, es Y" / "No fue X. Fue Y." | 8+ | "No es magia ni prisa: es proceso." "No fue suerte. Fue un sitio…" "No es percepción nuestra. Es lo que dice la ciencia" |
| "¿Listo para…?" en el CTA final | 9 | Todas las páginas de servicio |
| "El tiempo justo / sin atajos / sin vueltas / sin complicaciones" | 10+ | landing, corporativo, wordpress, ecommerce |
| "A la altura de tu empresa" | 4 | corporativo |
| "Cuéntanos… Desde ahí definimos el alcance correcto para tu proyecto." | 5 | **idéntico** en landing, corporativo, wordpress, ecommerce |
| Grandilocuencia vacía | — | "infinitas posibilidades", "algo extraordinario juntos", "Escalabilidad extrema", "Seguridad de nivel empresarial", "Los números hablan por sí solos", "crecer sin límites" |

**Regla para quitar el olor a IA:** cada frase debe tener un dato que solo tú puedes decir (un nombre de cliente, un número real, un precio, un plazo, una anécdota). Si la frase podría estar en el sitio de cualquier agencia, se borra o se reescribe.

---

## 3. El mensaje central (propuesta)

### 3.1 Quién eres, en una frase

> **Marmo Creativo: páginas web que te traen clientes, hechas por un diseñador con 15 años de oficio. Rápido cuando lo necesitas rápido, a la medida cuando lo necesitas a la medida.**

Tu ventaja real frente a una agencia **y** frente a Wix no es "la tecnología": es que **hablas directo con quien diseña y programa** y que tienes precios y plazos fijos. Eso hay que repetirlo en todas las páginas.

### 3.2 Una escalera, no un catálogo

En vez de 10 productos sueltos, tres caminos claros. Cada uno con una promesa honesta:

| Camino | Producto(s) | Promesa honesta | Palabra clave |
|---|---|---|---|
| **1. Rápido** | Express $3,500 (72 h) · Express Plus $5,000 (5 días) | "Partimos de una estructura que ya probamos con negocios como el tuyo y la vestimos con tu marca. Por eso son 3 días y no 3 semanas." | **estructura probada** |
| **2. A la medida** | Sitio a medida $7,000 · WordPress $8,000 · Tienda en línea $20,000 · Sistemas a medida (cotización) | "Diseño desde cero, pensado para tu empresa." | **diseño desde cero** |
| **3. Hazlo tú** | Creador con IA (por invitación) | "Si prefieres armarla tú, te prestamos la herramienta que usamos." | **herramienta** |
| + Cuidarla | Mantenimiento mensual | "Que tu sitio no vuelva a quedar abandonado." | — |

**Reglas de vocabulario (para que nada vuelva a contradecirse):**

- **Nunca** usar "plantilla" en textos de venta. Para Express: "estructura probada para tu giro". (Es verdad y suena a ventaja, no a defecto.)
- "A la medida" / "desde cero" **solo** para el camino 2.
- **Ninguna página critica** las plantillas, la IA o los constructores. Se habla de lo que *sí* das, no de lo que hacen otros. (Wix y "agencia tradicional" se quedan solo en la tabla comparativa de /precios, que es neutral.)
- Un nombre por producto: **Página Express**, **Express Plus**, **Sitio a medida** (antes "Corporativo"), **WordPress**, **Tienda en línea**, **Sistemas a medida** (antes CMS Custom/Personalizado), **Mantenimiento**, **Creador con IA**.

### 3.3 La voz

- **Primera persona del plural está bien**, pero que se sepa que hay una persona: Manuel aparece con foto y nombre en home, /sitio-a-medida y /empezar. "Hablas directo con quien hace tu página" es tu mejor argumento contra la sensación de "hecho con IA".
- Frases cortas. Números concretos. Clientes con nombre.
- CTAs con verbo y resultado, no "¿Listo para…?": *"Quiero mi página esta semana"*, *"Mándame tu cotización"*, *"Ver cómo quedaría la mía"*.
- Una sola versión de las cifras en todo el sitio (ver §5).

### 3.4 Navegación propuesta

```
Página en 72 h ▾          A la medida ▾            Otros servicios ▾      Portafolio   Blog   Herramientas ▾   [Mi página en 72 h]
  Página Express            Sitio a medida           Diseño gráfico
  Express Plus              WordPress                Desarrollo de software
  Precios                   Tienda en línea          Outsourcing para agencias
  Por giro / por ciudad     Sistemas a medida        Creador con IA (hazlo tú)
                            Mantenimiento
```

- **Landing pages:** decisión tuya (ver §6). Mi recomendación: quitarla como paquete.
- **/para-emprendedores:** dejarla solo como landing de anuncios (fuera del menú, como está), pero alineada al copy de "Sitio a medida".

---

## 4. Copy propuesto por página

Pongo **qué cambiar** y el **texto listo para pegar**. Donde doy opciones (A/B/C), la primera es mi recomendación.

### 4.1 Home (`app/page.tsx`)

**Metadata** — se queda igual, está bien.

**Hero**

- Eyebrow: `Hosting y dominio del primer año incluidos · Garantía de 72 horas` → se queda.
- H1 — opciones:
  - **A)** `Tu página web lista en 72 horas. Si no, no la pagas.` ← la garantía es tu mejor gancho; súbela al titular.
  - B) `Tus clientes ya te están buscando en Google. Que te encuentren a ti.`
  - C) `De no aparecer en Google a tener página y mapa en 3 días.`
- Subtítulo:
  > Página profesional + perfil de Google Maps por **$3,500 MXN**, pago único. La diseña y la publica Manuel Marmolejo, diseñador con 15 años de oficio. Hablas directo con él, no con un call center.
- Botón: `Quiero mi página esta semana` · Link secundario: `O escríbeme por WhatsApp`
- Franja: `+140 negocios en todo México · 15 años diseñando y programando` · Botón: `Ver lo que opinan`

**Sección Oferta** (`#oferta`)

- Etiqueta: `Qué recibes`
- H2: `Todo lo que necesitas para que te encuentren, por $3,500`
- Párrafo 1:
  > Antes de llamarte, tus clientes te buscan en Google. Si no apareces, le llaman al de junto. Te entregamos página y perfil de Google Maps listos en 72 horas hábiles, por un precio fijo.
- Párrafo 2: `$3,500 MXN, pago único. El primer año de hosting y dominio .com corre por nuestra cuenta.`
- Tarjetas (`beneficios`):

| Título | Descripción |
|---|---|
| Una página que da confianza | Diseñada para tu giro, con tu logo, tus fotos y tus colores. Se ve bien en el celular, que es donde te van a ver. |
| Apareces en Google Maps | Damos de alta o arreglamos tu perfil para que salgas cuando busquen "cerca de mí". |
| Te escriben en un toque | Botón de WhatsApp y formulario. Ningún cliente se queda con la duda. |
| Hosting, dominio y candado SSL | El primer año va incluido. Después renuevas en $1,500 al año. Nada más. |
| 72 horas o no la pagas | Si nos tardamos más de 72 horas hábiles por nuestra parte, no nos debes nada. |
| Una ronda de ajustes | La revisas, nos mandas todos tus cambios juntos y los aplicamos antes de publicar. |

**Sección "Cómo lo logramos"** — aquí se resuelve lo de la plantilla con honestidad.

- Etiqueta: `Cómo es posible`
- H2: `¿Por qué 3 días y no 3 semanas?`
- Texto:
  > Porque no empezamos en blanco. Para cada giro (consultorios, restaurantes, despachos, estéticas…) ya tenemos una estructura probada: qué secciones van, en qué orden y qué necesita ver tu cliente para escribirte.
  >
  > Sobre esa base ponemos tu marca, tus fotos, tus servicios y tus datos. Así el tiempo se va en lo que importa —que tu página se vea como tu negocio— y no en reinventar un menú.
  >
  > ¿Necesitas algo diseñado desde cero? Para eso está el **Sitio a medida**.
- Tarjetas (`condiciones`) — título y texto:

| Título | Descripción |
|---|---|
| Nos mandas todo de una vez | Logo, fotos, servicios, horarios y datos de contacto. Es lo que más tiempo ahorra. |
| Estructura probada para tu giro | Sabemos qué funciona para negocios como el tuyo. Nosotros la adaptamos a tu marca. |
| El reloj arranca con tu pago | Desde que confirmamos tu pago y tu información, cuentan las 72 horas hábiles. |
| Hablas con quien la hace | Sin intermediarios. Quien te contesta el WhatsApp es quien diseña tu página. |
| Respuestas el mismo día | Si tenemos una duda y nos respondes rápido, el plazo se mantiene. |
| Una ronda de ajustes | Revisas, juntas tus cambios y los aplicamos antes de publicar. |

**Sección Precios resumen**

- Etiqueta: `Precios fijos`
- H2: `Pagas una vez. Sin mensualidades.`
- Texto:
  > Express y Express Plus incluyen el primer año de hosting y dominio .com. Después renuevas una vez al año: $1,500 (.com) o $2,000 (.com.mx / .mx). Si tu negocio crece, ampliamos tu página y te descontamos lo que ya pagaste.
- En `tablaPrecios`:
  - Express: item `"1 página con plantilla de tu giro"` → `"1 página con estructura probada para tu giro"`.
  - Express Plus: `"Entrega en 5 días"` → `"Entrega en 5 días hábiles"`.
  - Sitio Corporativo → renombrar **Sitio a medida**; lead `"Diseñado desde cero:"`; items: `"Diseño original para tu empresa"`, `"Hasta 8 secciones"` (o el número real), `"Optimizado para velocidad y Google"`, `"Entrega en 3-4 semanas"`.
  - Proyectos a medida → precio `"Cotización"` (no "$8,000+"); lead `"WordPress, tiendas y sistemas:"`; items: `"WordPress desde $8,000"`, `"Tienda en línea desde $20,000"`, `"Sistemas a medida"`, `"Mantenimiento mensual desde $800"`. Quitar "Entrega en 4-6 semanas" (cada uno tiene su plazo).

**Sección Acerca de** — que se note que hay una persona. Agregar foto de Manuel.

> **Detrás de Marmo Creativo estoy yo, Manuel Marmolejo.** Soy diseñador gráfico y programador, y llevo más de 15 años haciendo sitios, sistemas y marcas para empresas de todos los tamaños. Cuando me escribes, te contesto yo. Cuando hay que hacer un cambio, lo hago yo.

- Franja: `Trato directo · Precios fijos · Plazos que se cumplen` / `Marmo Creativo desde 2025 · Diseñando desde 2010` (ajusta el año real).
- Stats: dejar 15+ / 140+ / 420+ (si son reales, ver §5).

**Sección Servicios**

- Texto lateral: `¿Tu proyecto es más grande? También hago:` (o "hacemos", según la voz que elijas).
- Botón: `Ver todos los servicios`.

**Testimonios**

- H2: `Lo que dicen quienes ya trabajaron con nosotros`
- Sub: quitar "No son maquetas ni casos hipotéticos. Son resultados reales de negocios reales." → `Con nombre, apellido y sitio en línea. Puedes visitarlos.`

**Footer** (`components/layout/footer.tsx`)

- H2: `¿Arrancamos esta semana?` (alternativa: `Tu negocio en Google antes del viernes.`)
- Descripción: `Estudio digital mexicano. Páginas web, sistemas y diseño para negocios de todo el país, con trato directo y precios fijos.`
- Considera un correo con tu dominio (`hola@marmo-creativo.com`) en lugar de Gmail: da más confianza.

### 4.2 /empezar

- H1: `Empieza tu página hoy.`
- Sub: `Llena esto en 2 minutos. Se abre WhatsApp con tus datos y ahí me mandas tu logo y fotos.`
- El form debería tener un selector **Express / Express Plus** y que el mensaje diga el paquete elegido (hoy Express Plus manda "quiero mi Página Express").

### 4.3 /precios

Está bastante bien; solo alinear:

- Mismos cambios en `paquetes` que en la tabla del home (son copias; idealmente que ambos lean de un solo archivo, p. ej. `lib/seo/oferta.ts`, para que no vuelvan a desalinearse).
- H1: `Precios claros para tu página web.` → se queda, o `Sabes cuánto pagas antes de empezar.`
- Comparativa: "Hecha por un profesional" → `Diseñada por una persona, no por ti`. Lo demás bien.
- Aclarar IVA en una línea: `Precios en pesos mexicanos. Si requieres factura, se agrega IVA.` (o lo que aplique).

### 4.4 /paginas-web (hub)

Hoy es el más genérico ("Velocidad optimizada", "Seguridad total", "Fácil de usar", "Soporte continuo" = cualquier agencia del mundo). Propuesta:

- Eyebrow: `Páginas web`
- H1: `¿Rápido o a la medida? Tú eliges.`
- Intro: `Si necesitas aparecer en Google ya, tienes la Página Express en 72 horas. Si tu empresa necesita un sitio diseñado desde cero, una tienda o un sistema, lo hacemos a la medida. En los dos casos hablas directo con quien lo hace.`
- Sustituir `whyUs` por los **dos caminos** (dos tarjetas grandes):
  - **Página Express** — `Desde $3,500 · 72 horas` — `Estructura probada para tu giro, con tu marca. Ideal si hoy no tienes página o la que tienes no sirve.` → /precios
  - **A la medida** — `Desde $7,000 · 3-6 semanas` — `Diseño desde cero, WordPress, tiendas en línea y sistemas. Para empresas que necesitan algo propio.` → #paquetes
- La tabla de paquetes debe **incluir Express** (y quitar Landing si decides eliminarla).
- `featuredPackages`: CMS Personalizado → `Sistemas a medida`.
- CTA final: H2 `¿No sabes cuál te conviene?` · Texto `Cuéntame qué vende tu negocio y a quién. Te digo en un mensaje qué paquete te sirve, aunque sea el más barato.` · Botón `Pregúntame por WhatsApp`.

### 4.5 /paginas-web/sitio-corporativo → "Sitio a medida"

- Title: `Sitio Web a la Medida para tu Empresa | Marmo Creativo` (quitar "Empresas Grandes").
- Eyebrow: `Para empresas que ya crecieron y su página no`
- H1: `Un sitio diseñado desde cero para tu empresa`
- Intro: `Cuando tu empresa ya tiene años, clientes y equipo, una página de una sola sección se queda corta. Diseñamos un sitio original, con varias secciones, que explica bien lo que haces y por qué confiar en ti.`
- Bullets: `Diseño original, no una estructura prediseñada` · `3-4 semanas de entrega, 3 meses de soporte incluidos`
- Why: H2 `Tu empresa creció. Tu página no.` · Texto `Una sola sección no alcanza para explicar servicios, equipo, trayectoria y casos. Un sitio a la medida ordena todo eso para que tu cliente encuentre lo que busca y te escriba.`
- Casos: H2 `Algunos sitios que hemos hecho` · Texto `Entra a cualquiera y navégalo.`
- Includes: "Estructura completa para empresas grandes" → `Las secciones que tu empresa necesita` / "Presencia digital que respalda tu trayectoria" → `Diseño que se ve del tamaño de tu empresa`.
- CTA: H2 `Platiquemos de tu empresa` · Texto `Mándame qué hace tu empresa y qué te gustaría que tuviera tu sitio. Te respondo con propuesta y plazo.`

### 4.6 /paginas-web/landing-pages

Ver decisión en §6. Si se queda, debe diferenciarse de Express Plus. Una opción con sentido: **Landing para campañas** (Google Ads / Meta Ads), diseñada desde cero, con medición de conversiones. Si se va, redirigir la URL a /precios.

Si se queda, mínimo corregir: bullet "2 meses" vs stat "3 meses" (elige uno).

### 4.7 /paginas-web/wordpress, /ecommerce, /cms-custom

Son los menos problemáticos. Cambios comunes:

- Borrar en los tres: `"No son maquetas ni plantillas de muestra. Son…"` → `Entra y navégalos: están en línea.`
- Títulos de casos repetidos ("Tiendas reales. Ventas reales.") → algo específico: WordPress `Sitios que sus dueños actualizan solos` · Tienda `Tiendas que ya están vendiendo` · Sistemas `Sistemas que hoy mueven negocios`.
- CTA (texto idéntico en las 4 páginas) → uno distinto por página:
  - WordPress: `Cuéntame qué quieres poder cambiar tú solo en tu sitio y te digo cómo quedaría.`
  - Tienda: `Mándame cuántos productos tienes y cómo envías. Con eso te doy precio y plazo.`
  - Sistemas: `Explícame el proceso que hoy haces a mano o en Excel. Si se puede sistematizar, te digo cómo y cuánto.`
- /cms-custom: renombrar a **Sistemas a medida** · quitar "Escalabilidad extrema" (→ `Crece contigo`), "Seguridad de nivel empresarial" (→ `Tu información protegida`), "4 Tecnologías de vanguardia" (→ quitar esa stat; al cliente no le importa el stack).

### 4.8 /paginas-web/mantenimiento

- Title: `Mantenimiento Web Mensual | Marmo Creativo` (quitar "Empresas Grandes").
- Eyebrow: `Para sitios que se quedaron sin quien los cuide`
- H1: `Tu sitio no debería quedarse sin dueño otra vez` (o mantener el actual, está bien).
- Intro: `El programador desapareció, nadie actualiza los plugins y nadie sabe dónde está el hosting. Nos pasa a todos. Lo revisamos, lo ponemos al día y lo cuidamos cada mes.`
- **Stats — corregir urgente:**
  - `90% Uptime garantizado` → **`99.9%`** `Tiempo en línea` (o quítala si no la puedes garantizar).
  - `30K Sitios hackeados diarios` → quitar, o poner fuente.
  - `24/7 Monitoreo continuo` → OK si es real (monitor automático).
- Testimonios: quitar "Empresas que rescatamos" con los mismos 3 testimonios. Si no tienes testimonio de rescate, mejor una historia corta real: *"Un cliente llegó con su WordPress infectado y sin acceso al hosting. En X días lo limpiamos, recuperamos el dominio y hoy…"*.
- "Cuidado Total — Para empresas grandes que no pueden permitirse otro abandono" → `Para sitios que no pueden caerse ni un día`.
- "Cambios ilimitados" → ponle un límite razonable o define "cambios menores ilimitados"; ilimitado te puede comer el mes.

### 4.9 /para-emprendedores

Es la página que más contradice el resto. Cambios mínimos:

- Metadata description: quitar "sin plantillas ni IA genérica" → `Sitio web diseñado desde cero para negocios que ya funcionan y quieren verse así. $7,000 MXN, entrega en 3-4 semanas.`
- Hero intro (reemplazar completo):
  > Tu negocio funciona. Tus clientes te recomiendan. Pero cuando alguien nuevo te busca en internet, lo que encuentra no se parece a lo que construiste. Diseñamos un sitio desde cero que muestre tu negocio como es: serio, confiable y listo para recibir clientes nuevos.
- H2 split: `Sitio Corporativo: hecho a tu medida, no a la medida de un theme` → `Diseñado para tu negocio, desde la primera línea`. Texto: `Antes de diseñar, platicamos de qué haces, a quién le vendes y qué tiene que sentir alguien que entra a tu sitio. Con eso diseñamos y construimos cada sección.`
- `servicioDirecto`: quitar "cero plantillas" y "no con 'armadores' automáticos":
  - `Diseño original, pensado para tu marca`
  - `Rápido en el celular y listo para Google desde el primer día`
  - `Cada sección con un propósito: que confíen en ti y te escriban`
  - `Hablas directo con quien lo diseña y lo programa`
- `noEsParaTi`: quitar "Quieres que se vea bien usando una plantilla gratuita" → `Necesitas tu página esta semana (para eso está la Página Express)` — así lo mandas al otro producto en lugar de insultarlo.
- FAQ "¿En verdad lo entregan en 2-3 semanas?" → **3-4 semanas** para alinear con /sitio-corporativo. Respuesta: `Sí. Te mostramos el diseño en la primera semana; cuando lo apruebas, lo construimos. El plazo depende también de qué tan rápido nos mandes textos y fotos.`
- Dato `+ Ventas — Clutch 2024` es vago; quítalo o pon la cifra real.
- "No es percepción nuestra. Es lo que dice la ciencia del comportamiento." → `Lo dicen los estudios de credibilidad web de Stanford.`
- "No fue suerte. Fue un sitio bien construido…" → `Un sitio bien construido, con SEO correcto desde el primer día, que sigue trayendo visitas sin que nadie lo empuje.`
- CTA final: "En minutos te decimos exactamente cómo se vería tu nuevo sitio…" → `Mándame tu página actual (o tu Instagram). Te digo qué cambiaría y en cuánto tiempo.`

### 4.10 /creador-de-sitios-web

El copy es de los más honestos del sitio. Solo encuadrarlo como **"hazlo tú"** para que no choque con el resto:

- Eyebrow: `Hazlo tú, con nuestra herramienta`
- H1: `Arma tu página tú mismo, con ayuda de IA`
- Intro: `Es la herramienta que usamos internamente, abierta por invitación. Respondes un briefing, la IA te propone 3 diseños, eliges uno y lo ajustas a tu gusto. Al final te llevas tu sitio en un ZIP.`
- "No es una plantilla genérica: el diseño y los textos salen de tu negocio…" → `El diseño y los textos salen de tu briefing, con una base técnica pensada para Google.`
- Mover en el menú a **Otros servicios** o a su propio enlace, no dentro de "Páginas web".

### 4.11 /desarrollo-software

- H1 actual "Un código para todas las plataformas." habla de tecnología, no del cliente. Propuesta:
  - H1: `Software que quita trabajo repetitivo de tu empresa`
  - Intro: `Apps, sistemas internos y automatizaciones para que tu equipo deje de copiar y pegar entre Excel, correo y WhatsApp. Un solo desarrollo que funciona en web, celular y computadora.`
- Bullets "70% menos costo" / "50% menos tiempo" → quitar porcentajes: `Un solo desarrollo para web, iOS, Android y escritorio` · `Te entregamos el código: es tuyo`.
- Sección stats "Los números hablan por sí solos" (70/50/90 %) → reemplazar por **ejemplos concretos**: `Genetic Lab: herramientas internas para sus procesos de laboratorio` · `TOEIC MX: sistema de citas y exámenes` · `Fit by Blue: plataforma de usuarios`.
- "Ventajas del desarrollo JavaScript" → al cliente no le importa JavaScript. Título: `Por qué así` y reescribir las tarjetas en beneficios (`Un solo equipo para todo`, `Cambios que se aplican en todas las plataformas a la vez`, etc.).
- **Alinear tiempos con /outsourcing** (apps móviles 15-30 días vs 6-12 semanas). Recomiendo usar los plazos más largos/realistas en ambas.
- CTA: "¿Listo para digitalizar tu empresa? Deja de usar software genérico." → `¿Qué haces a mano que podría hacerse solo?` · `Cuéntame el proceso y te digo si se puede automatizar y cuánto costaría.`

### 4.12 /diseno-grafico

- H1: "Tu marca merece diseños que impacten." → `Diseño gráfico de alguien que también programa tu página` (tu diferenciador: marca + web en un solo lugar) o `Tu marca, bien hecha desde el logo hasta el post`.
- Intro: `Logotipos, identidad completa, contenido para redes e impresos. Llevo 15 años diseñando para marcas como Sonora Santanera, CES Energy y Capetillo Producciones.` (si tienes permiso de mencionarlas).
- Hero "Redes sociales Desde $1,500/mes" → **$2,200** (o baja el plan Básico a $1,500).
- Los 3 planes de redes **no dicen qué incluyen**. Agregar items, por ejemplo: Básico `8 posts al mes · 1 red social` / Profesional `12 posts + 4 historias · 2 redes` / Premium `20 posts + reels · 3 redes`. (Pon tus números reales.)
- CTA: "Empecemos a crear algo extraordinario juntos." → `Mándame tu logo actual (si tienes) y te digo qué haría.`

### 4.13 /outsourcing

Es la que más promete cosas que un estudio de una persona no puede sostener. Propuesta honesta (y más creíble para una agencia de diseño, que justamente busca a alguien confiable, no a un "equipo dedicado" genérico):

- H1: "Multiplica tus ingresos sin contratar desarrolladores." → se puede quedar; alternativa más concreta: `Tu agencia diseña. Yo lo programo. Tu cliente nunca se entera.`
- Intro: quitar "Somos el equipo técnico de agencias de diseño exitosas" → `Desarrollo en marca blanca para agencias de diseño: convierto tus diseños en sitios, tiendas y apps funcionando, bajo tu nombre. Tú das la cara y cobras el proyecto completo.`
- heroStats: `300+ proyectos` → **420+** (igual que home) · `98% satisfacción` → quitar (o sustituir por `140+ clientes`).
- Planes: quitar/ajustar `Account manager dedicado`, `Equipo dedicado exclusivo`, `Soporte 24/7 prioritario`, `Exclusividad territorial`, `Revenue sharing` si no los puedes dar hoy. Sustituir por cosas reales: `Prioridad en tu calendario`, `Reporte de avance semanal`, `Canal directo de WhatsApp con el desarrollador`.
- Explicar la comisión con un ejemplo (hoy confunde): `Ejemplo: tu cliente paga $20,000. Nosotros te facturamos $16,000 (20 % de comisión para ti). Si le cobras más, la diferencia también es tuya.` (ajusta al modelo real).
- CTA notes: `Respuesta en 2 horas` → `Respuesta el mismo día hábil` (si no puedes garantizar 2 h) · quitar `98% satisfacción`.
- Metadata (layout.tsx) dice "Diseño y desarrollo… para agencias **y empresas**", la página solo habla de desarrollo para agencias de diseño. Alinear: `Desarrollo web en marca blanca para agencias de diseño | Marmo Creativo`.

### 4.14 /herramientas

Está bien. Solo el CTA: "hecha a tu medida, con entrega rápida y precio justo" → `¿Te sirve algo que no está aquí? Dime qué y vemos si lo hago.`

### 4.15 Giros y ciudades (`lib/seo/giros.ts`, `lib/seo/ciudades.ts`)

Son de lo mejor escrito del sitio (concretos, del cliente). Solo:

- `ciudades.ts:123` y `:137` usan "plantilla" → `estructura probada para tu giro`.
- Agregar más giros: tienes 4; cada uno es una puerta de entrada de Google. Candidatos fáciles: psicólogos, veterinarias, gimnasios, inmobiliarias, talleres mecánicos, contadores.

---

## 5. Cifras: una sola versión para todo el sitio

Confirma estas y que se usen igual en todas partes:

| Dato | Valor a usar | Dónde aparece hoy distinto |
|---|---|---|
| Años de experiencia | 15+ | — |
| Clientes | 140+ | — |
| Proyectos | 420+ | /outsourcing dice 300+ |
| Satisfacción | (quitar) | /outsourcing 98 % |
| Uptime mantenimiento | 99.9 % o quitar | /mantenimiento 90 % |
| Sitio a medida (corporativo) | 3-4 semanas | /para-emprendedores 2-3 |
| Soporte landing | 2 o 3 meses | /landing-pages dice ambos |
| Redes sociales desde | $2,200 | /diseno-grafico hero $1,500 |
| App móvil | (definir) | 15-30 días vs 6-12 semanas |
| App escritorio | (definir) | 20-40 días vs 4-10 semanas |

Y verifica que tienes permiso de los clientes para usar sus nombres, testimonios y los datos de Search Console de Capetillo.

**Técnico (para que no vuelva a pasar):** las tablas de precios del home y de /precios son dos copias del mismo array. Muévelo a `lib/seo/oferta.ts` (donde ya están las FAQs) y que ambas páginas lo importen. Lo mismo con los 3 testimonios que están copiados en home y mantenimiento.

---

## 6. Decisiones que necesito de ti

1. **Landing Pages ($5,000, 2 semanas):** ¿la quitamos (recomendado, porque Express Plus la canibaliza) o la convertimos en "Landing para campañas de anuncios"?
2. **Voz:** ¿"nosotros" (estudio) o "yo, Manuel" (persona)? Recomiendo nosotros en general + Manuel con foto y primera persona en "Acerca de", /empezar y CTAs de WhatsApp.
3. **Nombre "Sitio Corporativo" → "Sitio a medida":** ¿de acuerdo? (Cambiar el nombre no obliga a cambiar la URL.)
4. **Outsourcing:** ¿qué de lo prometido en los planes sí puedes cumplir hoy (account manager, 24/7, exclusividad territorial)?
5. **Creador con IA:** ¿lo sigues empujando como producto o lo bajas a "herramienta beta"? Afecta dónde va en el menú.

---

## 7. Orden sugerido para aplicar

1. **Urgente (10 min):** 90 % uptime, 98 % satisfacción, 300+ vs 420+, $1,500 vs $2,200, 2-3 vs 3-4 semanas.
2. **Quitar contradicciones:** /para-emprendedores (anti-plantilla/anti-IA) y la palabra "plantilla" en home, precios y ciudades.
3. **Home nuevo** (hero, oferta, cómo lo logramos, acerca de con foto).
4. **Hub /paginas-web** con los dos caminos + menú reorganizado.
5. Páginas de servicio (frases repetidas y CTAs).
6. Software, diseño y outsourcing.
