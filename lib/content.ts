/**
 * All page copy in one place. Sections stay presentational and the text can be
 * swapped for real content (or wired to a CMS) without touching components.
 */

export const nav = [
  { label: "Productos", href: "#features" },
  { label: "Plantillas", href: "#templates" },
  { label: "Herramientas", href: "#tools" },
  { label: "Ejemplos", href: "#gallery" },
  { label: "Precios", href: "#pricing" },
];

export const statsIntro =
  "Sumate a miles de personas que ya manejan su negocio desde acá";

export const stats = [
  { prefix: "+", value: 14, suffix: " M", label: "de proyectos publicados" },
  { prefix: "+", value: 36, suffix: " MM$", label: "generados por creadores" },
  { prefix: "+", value: 200, suffix: "", label: "países y territorios" },
];

export const templates = [
  { name: "Cerámica", category: "Tienda", src: "/media/templates/tpl-1.jpg" },
  { name: "Barbería", category: "Reservas", src: "/media/templates/tpl-2.jpg" },
  { name: "Piano", category: "Cursos", src: "/media/templates/tpl-3.jpg" },
  { name: "Vivero", category: "Catálogo", src: "/media/templates/tpl-4.jpg" },
  { name: "Club", category: "Membresías", src: "/media/templates/tpl-5.jpg" },
  { name: "Estudio", category: "Portafolio", src: "/media/templates/tpl-6.jpg" },
];

/**
 * Fake site previews for the hero marquee. Each one renders as a miniature
 * website (chrome + nav + hero) rather than a bare photo — that framing is what
 * makes the row read as "sites built here" instead of a stock gallery.
 */
export const siteCards = [
  {
    brand: "Arcilla Viva",
    nav: ["Shop", "Studio"],
    cta: "Cart (0)",
    title: "Barro y forma",
    theme: "cream" as const,
    src: "/media/templates/tpl-1.jpg",
  },
  {
    brand: "Cancha Norte",
    nav: ["About", "Programs", "Coaches"],
    cta: "Register",
    title: "Verano en la cancha",
    theme: "dark" as const,
    src: "/media/templates/tpl-5.jpg",
  },
  {
    brand: "Casa Preludio",
    nav: ["Lessons", "Philosophy"],
    cta: "Book",
    title: "Estudio de piano",
    theme: "light" as const,
    src: "/media/templates/tpl-3.jpg",
  },
  {
    brand: "Fold & Fern",
    nav: ["Plants", "Care"],
    cta: "Shop",
    title: "Vivero urbano",
    theme: "cream" as const,
    src: "/media/templates/tpl-4.jpg",
  },
  {
    brand: "Sharp Lane",
    nav: ["Cuts", "Team"],
    cta: "Turnos",
    title: "Barbería de barrio",
    theme: "dark" as const,
    src: "/media/templates/tpl-2.jpg",
  },
  {
    brand: "Atelier Nine",
    nav: ["Work", "Contact"],
    cta: "Hire",
    title: "Estudio de diseño",
    theme: "light" as const,
    src: "/media/templates/tpl-6.jpg",
  },
];

export const features = [
  {
    title: "Servicios",
    body: "Publicá lo que hacés, con precios claros y un formulario que convierte.",
    audience: "Consultoras y estudios",
    src: "/media/features/feat-1.jpg",
  },
  {
    title: "Tienda online",
    body: "Catálogo, stock, envíos y cobros integrados desde el primer día.",
    audience: "Marcas y productores",
    src: "/media/features/feat-2.jpg",
  },
  {
    title: "Facturación",
    body: "Presupuestos y facturas con seguimiento de pagos automático.",
    audience: "Freelancers",
    src: "/media/features/feat-3.jpg",
  },
  {
    title: "Agenda",
    body: "Turnos online sincronizados con tu calendario y recordatorios.",
    audience: "Salud y bienestar",
    src: "/media/features/feat-4.jpg",
  },
  {
    title: "Donaciones",
    body: "Campañas con metas visibles y aportes recurrentes.",
    audience: "ONG y comunidades",
    src: "/media/features/feat-5.jpg",
  },
  {
    title: "Membresías",
    body: "Contenido cerrado por suscripción, con niveles y accesos.",
    audience: "Creadores",
    src: "/media/features/feat-6.jpg",
  },
  {
    title: "Blog",
    body: "Editor por bloques, programación de posts y newsletter incluida.",
    audience: "Medios y autores",
    src: "/media/features/feat-7.jpg",
  },
  {
    title: "Portafolio",
    body: "Galerías a pantalla completa pensadas para trabajo visual.",
    audience: "Fotografía y diseño",
    src: "/media/features/feat-8.jpg",
  },
];

export const tools = [
  { title: "Extensiones", body: "Conectá logística, contabilidad y CRM sin código." },
  { title: "Pagos", body: "Tarjetas, transferencias y billeteras en un solo panel." },
  { title: "Capital", body: "Financiamiento según la facturación de tu tienda." },
  { title: "Analítica", body: "Tráfico, embudos y ventas en el mismo lugar." },
  { title: "Editor", body: "Arrastrá, soltá y publicá. Sin romper el diseño." },
  { title: "Diseño asistido", body: "Paletas y tipografías propuestas por IA." },
  { title: "Email", body: "Campañas que heredan la identidad de tu sitio." },
  { title: "Dominios", body: "Registro, transferencia y SSL automático." },
  { title: "SEO", body: "Metadatos, sitemap y redirecciones gestionadas." },
];

export const steps = [
  {
    title: "Elegí una base",
    body: "Arrancá desde una plantilla o dejá que el asistente arme una a partir de tres respuestas.",
  },
  {
    title: "Definí tu identidad",
    body: "Logo, colores y tipografías se aplican a todo el sitio de una sola vez.",
  },
  {
    title: "Cargá tu contenido",
    body: "Textos, fotos y videos en bloques que ya son responsive.",
  },
  {
    title: "Conectá tus herramientas",
    body: "Cobros, agenda, envíos y analítica desde el panel de extensiones.",
  },
  {
    title: "Revisá en cada pantalla",
    body: "Previsualización real de escritorio, tablet y móvil antes de publicar.",
  },
  {
    title: "Publicá y medí",
    body: "Sale online con tu dominio propio y empezás a leer datos ese mismo día.",
  },
];

export const faqs = [
  {
    q: "¿Necesito saber programar?",
    a: "No. Todo se arma con bloques visuales. Si sabés código, podés inyectar CSS y HTML propio en cualquier sección.",
  },
  {
    q: "¿Puedo usar un dominio que ya tengo?",
    a: "Sí. Podés transferirlo o apuntar los DNS al sitio sin perder el correo asociado.",
  },
  {
    q: "¿Qué pasa con mis datos si cancelo?",
    a: "Podés exportar contenido, productos y contactos en cualquier momento, incluso durante la prueba.",
  },
  {
    q: "¿Cómo funcionan los cobros?",
    a: "Se integran pasarelas de pago con liquidación directa a tu cuenta. La comisión depende del plan.",
  },
  {
    q: "¿El sitio va a andar rápido?",
    a: "Las imágenes se optimizan y se sirven desde CDN. El puntaje de rendimiento se ve en el panel.",
  },
];

export const support = [
  {
    title: "Centro de ayuda",
    body: "Guías paso a paso y videos cortos para cada función del editor.",
  },
  {
    title: "Comunidad",
    body: "Foros donde otros creadores resuelven casos reales todos los días.",
  },
  {
    title: "Sesiones en vivo",
    body: "Webinars semanales con especialistas y espacio para preguntas.",
  },
];

export const footerColumns = [
  {
    title: "Productos",
    links: ["Sitios web", "Tienda online", "Agenda", "Facturación", "Email"],
  },
  {
    title: "Soluciones",
    links: ["Portafolios", "Restaurantes", "ONG", "Cursos", "Servicios"],
  },
  {
    title: "Recursos",
    links: ["Centro de ayuda", "Blog", "Guías", "Foros", "Novedades"],
  },
  {
    title: "Empresa",
    links: ["Nosotros", "Trabajá con nosotros", "Prensa", "Afiliados", "Contacto"],
  },
];

export const clients = Array.from({ length: 12 }, (_, i) => ({
  name: `Proyecto ${i + 1}`,
  src: `/media/clients/client-${i + 1}.jpg`,
}));
