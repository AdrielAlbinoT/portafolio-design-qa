# Build: Portafolio de Adriel Albino Tasayco en Astro

Instrucciones para construir el sitio. Este archivo es la única fuente de verdad: contiene el contenido, el diseño, el comportamiento y el orden de trabajo. No inventes textos, cifras, enlaces ni proyectos que no estén aquí. Si falta algo, deja un marcador visible con el formato `[PENDIENTE: descripción]` y repórtalo al final.

---

## 1. Objetivo

Sitio personal de una sola página para Adriel Albino Tasayco, diseñador UI/UX, QA tester y gráfico digital. Debe mostrar sus proyectos, su experiencia y sus servicios, y permitir el contacto por WhatsApp (botón directo) o correo, sin servidor ni variables de entorno.

Principios:
- Mostrar el trabajo antes que el texto.
- Información necesaria, pero jerárquica y fácil de captar en pocos segundos. Frases cortas, un mensaje por bloque.
- Fondo oscuro y un solo color protagonista: verde lima.
- Estático por defecto. Solo el menú, los filtros, el diálogo de proyectos, los botones de copiar y el fondo animado llevan JavaScript.
- Responsive completo, de 360px a 1920px, con imágenes y elementos que escalan con fluidez.

---

## 2. Stack

- **Astro** (versión estable actual), con `output: 'static'`.
- **Content Collections** de Astro con esquemas Zod para proyectos y experiencia.
- **astro:assets** (`<Image />` y `<Picture />`) para generar WebP y AVIF con `srcset`.
- **CSS plano** con variables (tokens). No usar Tailwind ni librerías de componentes.
- **JavaScript vanilla** dentro de `<script>` en los componentes que lo necesiten. No instalar React, Vue ni Svelte.
- **Despliegue en Vercel**, sin adaptador: salida estática.

Comandos de referencia:
```
npm create astro@latest portafolio -- --template minimal --typescript strict
npm run dev
npm run build
```

Variables de entorno: ninguna. El contacto es un enlace directo a WhatsApp, sin servidor.

---

## 3. Estructura de carpetas

```
src/
  components/
    Nav.astro
    Hero.astro
    About.astro
    Skills.astro
    Experience.astro
    Qa.astro
    Projects.astro
    ProjectCard.astro
    ProjectDialog.astro
    Contact.astro
    Footer.astro
    SmokeBg.astro
  content/
    config.ts
    projects/        (un archivo .md o .json por proyecto)
    experience/      (un archivo por empleo)
  data/
    tools.ts         (herramientas: hero, Sobre mí y franja del footer)
    contact.ts       (WhatsApp, correo y redes: Contacto y footer)
  lib/
    drawing.ts       (curvas de nivel y rúbrica de la firma, generadas en el build)
  layouts/
    Base.astro
  pages/
    index.astro
  styles/
    tokens.css
    global.css
  assets/
    hero/            (avatar-adriel.webp)
    projects/        (portada 4:3 por proyecto, pendiente)
    mockups/         (una carpeta por proyecto: src/assets/mockups/<slug>/, pendiente)
    brands/
public/
  favicon.png, apple-touch-icon.png
```

Las imágenes de `src/assets/mockups/` y `src/assets/projects/` las preparará el autor en carpetas. Mientras no existan, se usan los espacios de la sección 12.

---

## 4. Tokens y tipografía

Archivo: `src/styles/tokens.css`.

**Fuentes** (Google Fonts, cargadas en `Base.astro` con `display=swap`):
- Anton: display. Título del hero, títulos de sección, titulares de proyecto y botones grandes.
- Hurricane: solo para la firma "Adriel" del hero (token `--font-sign`).
- Montserrat 400, 600 y 700: texto, subtítulo, navegación, formularios y etiquetas.
- Pila de respaldo: Anton → Impact → "Arial Narrow" → sans-serif. Montserrat → "Helvetica Neue" → Arial → sans-serif.

**Colores**

Fondo oscuro con un leve tono verde, nunca negro puro. Un único color de acento: verde lima.

```css
:root {
  --base: #121411;        /* fondo del sitio, oscuro, no negro */
  --surface: #1B1E19;     /* tarjetas y bloques */
  --surface-2: #242820;   /* tarjetas en hover y campos de formulario */
  --fg: #F3F5EE;          /* texto principal */
  --muted: #B5BBAA;       /* texto secundario, contraste AA sobre --base */
  --line: rgba(243, 245, 238, 0.14);
  --lime: #C6F432;        /* color principal */
  --lime-ink: #0E1103;    /* texto sobre cualquier superficie lima */
  --lime-soft: rgba(198, 244, 50, 0.14);
  --case-tint: #3A4232;   /* tono neutro verdoso para el humo de fondo */
  --gutter: clamp(16px, 4vw, 56px);
  --max: 1200px;
  --gap: clamp(14px, 2vw, 22px);
  --radius-card: 16px;
  --radius-pill: 999px;
  color-scheme: dark;
}
```

**Regla de contraste**
- Todo texto sobre una caja lima usa `--lime-ink`. Nunca blanco sobre lima.
- Todo texto sobre `--surface` o `--base` usa `--fg` o `--muted`.
- Los colores de cada caso (sección 12) solo se usan como franja o punto de 6px. No se usan como fondo de texto.
- Los íconos de las apps conservan sus colores originales, porque son marcas ajenas al sistema.

**Escala tipográfica**
- Título del hero: `clamp(54px, 7.5vw, 108px)`, Anton, una sola línea en LG y XL, mayúsculas, interlineado 1, espaciado -0.025em.
- Subtítulo del hero: `clamp(18px, 2.2vw, 26px)`, Montserrat 600.
- Título de sección: `clamp(36px, 3.35vw, 48px)`, Anton, espaciado -0.025em.
- Titular de proyecto: 24px, Anton.
- Cuerpo: `clamp(16px, 1.2vw, 18px)`, Montserrat 400, interlineado 1.6. Máximo 3 líneas por bloque de texto.
- Etiqueta: 12px, Montserrat 700, mayúsculas, espaciado de letras 0.12em.

**Reglas**
- Nada de píxeles fijos en el contenido. Usar `%`, `vw`, `fr`, `clamp()` o `max-width`.
- Usar `aspect-ratio` en todo contenedor de imagen.
- `text-wrap: balance` en títulos.
- `overflow-wrap: anywhere` en correos y enlaces largos.

---

## 5. Breakpoints

| Nombre | Ancho | Columnas | Comportamiento |
|---|---|---|---|
| XS | 360–479px | 1 | Menú compacto, carruseles, sin rotaciones |
| SM | 480–759px | 1 | Tarjetas y formulario en una columna |
| MD | 760–1023px | 2 | Menú completo, dos columnas en proyectos y servicios |
| LG | 1024–1279px | 12 | Layout completo, flotantes activos |
| XL | 1280px o más | 12 | Contenido máximo de 1200px |

Usar `grid-template-columns: repeat(12, minmax(0, 1fr))` donde haga falta. Usar `minmax(0, 1fr)` para evitar desbordes.

---

## 6. Layout base

`Base.astro`:
- Idioma `es`. `<title>Adriel Albino Tasayco — Diseñador UI/UX y QA Tester</title>`.
- Meta description: "Diseñador UI/UX, QA tester y gráfico digital. Proyectos de apps, identidad de marca, diseño editorial y redes sociales."
- Meta viewport con `viewport-fit=cover`.
- Open Graph con título, descripción e imagen de la composición del hero.
- Favicon en `public/favicon.png` (y `apple-touch-icon.png`): isotipo circular de Adriel en blanco dentro de un círculo negro, legible en modo claro y oscuro.
- Renderiza `SmokeBg`, `Nav` y el `<main>` con las secciones en este orden: Hero, tira lima, Sobre mí, Experiencia, Proyectos, QA, Contacto. Después `Footer`.

---

## 7. Navegación flotante (`Nav.astro`)

**Posición**
- `position: fixed`, centrada horizontalmente.
- `top: calc(16px + env(safe-area-inset-top, 0px))`.
- Ancho máximo de 960px. Ancho de 92vw en móvil.

**Forma**
- Pastilla de 60px de alto, `border-radius: var(--radius-pill)`.
- Fondo `rgba(18, 20, 17, 0.7)`, `backdrop-filter: blur(12px)`, borde de 1px con `var(--line)`.

**Contenido en MD y más**
- Izquierda: "ADRIEL" en Anton, enlace a `#inicio`.
- Centro: Inicio, Sobre mí, Experiencia, Proyectos, QA, Contacto.
- Derecha: botón "Hablemos" en fondo `--lime` con texto `--lime-ink`, enlace a `#contacto`.

**Contenido en XS y SM**
- Izquierda: "ADRIEL".
- Derecha: botón circular de 44px con ícono de menú, en `--lime`. Abre un panel debajo de la pastilla con los enlaces en columna.
- El panel se cierra al elegir un enlace, al presionar Escape o al hacer clic fuera.

**Comportamiento**
- Al bajar más de 80px, se oculta con `transform: translateY(-140%)` en 250ms. Al subir, reaparece.
- El enlace de la sección visible se marca con un punto de `var(--lime)` debajo del texto. Usar `IntersectionObserver`.
- Cada enlace tiene área táctil de 44px.

**Accesibilidad**
- `aria-expanded` en el botón del menú.
- `aria-current="true"` en el enlace activo.
- Foco visible en todos los elementos, con contorno de 2px en `--lime`.

**JavaScript**: vanilla, en un `<script>` del componente.

---

## 8. Fondo animado (`SmokeBg.astro`)

Capa fija detrás de todo (`position: fixed; inset: 0; z-index: -1`), con `pointer-events: none`.

**Base**
- Fondo `var(--base)`. Sin degradado de color de fondo.
- Una capa de viñeta: `radial-gradient(ellipse 60% 55% at 50% 50%, rgba(18,20,17,0.8), rgba(18,20,17,0.4) 60%, transparent)`, para que el texto siempre sea legible.

**Cuatro manchas de humo**, con `border-radius: 50%`, `filter: blur(90px)`. Solo tonos derivados del lima y del neutro verdoso, con mezcla normal y baja opacidad:

| Mancha | Color | Tamaño | Posición | Duración | Opacidad |
|---|---|---|---|---|---|
| Lima | `--lime` | 52vmax | izquierda, arriba | 26s | 0.14 |
| Lima suave | `--lime` | 60vmax | izquierda, abajo | 32s | 0.08 |
| Neutro | `--case-tint` | 50vmax | derecha, arriba | 24s | 0.6 |
| Lima tenue | `--lime` | 34vmax | derecha, abajo | 20s | 0.1 |

Cada mancha usa `radial-gradient(circle, color 0%, transparent 68–70%)`.

**Animación**
- `drift`: de `translate(0,0) scale(1) rotate(0)` a `translate(5vw,-4vh) scale(1.12) rotate(18deg)` a `translate(-4vw,5vh) scale(0.92) rotate(-14deg)`.
- `morph`: `border-radius` que alterna entre dos formas orgánicas, en 18s.
- Usar `transform` y `opacity`. No animar `filter` ni posición.

**Reacción al cursor**
- Un contenedor `.px` recibe las variables `--px` y `--py`, de -1 a 1, con interpolación suave (factor 0.05 por cuadro).
- El desplazamiento máximo es de 36px en X y 28px en Y.
- Desactivado en dispositivos táctiles (`(pointer: coarse)`).

**Móvil**: en XS se muestran solo dos manchas (lima y neutro).

**Reduced motion**: con `prefers-reduced-motion: reduce`, sin animación ni reacción al cursor. El fondo queda estático con las mismas manchas.

**JavaScript**: solo para la reacción al cursor, en un `<script>` del componente, cargado sin bloquear (`defer` o al final del body).

---

## 9. Hero (`Hero.astro`) — rediseño con animaciones de texto y movimiento

Pantalla completa con animaciones de texto y movimiento (referencia de estilo: landonorris.com, adaptada a la marca). La barra flotante no cambia. Todo en vanilla JS y CSS, sin librerías.

**Entrada**
- La primera vez por sesión (`sessionStorage`) se muestra una pantalla `--lime` con el isotipo en negro que entra girando; a los 1,15 s la pantalla se recoge hacia arriba (`clip-path`). En las visitas siguientes de la sesión solo se ve la animación corta del texto.
- Las letras de las filas gigantes suben una por una (escalonadas 45 ms); el avatar sube con fundido, los íconos aparecen con rebote y el texto inferior y la tarjeta entran después.
- Un script en línea decide antes de pintar (`data-hero-anim` en `<html>`: `intro` o `quick`). Sin JS o con `prefers-reduced-motion` no hay entrada ni animaciones y todo se ve estático.

**Composición**
- Fondo: curvas de nivel (topográficas) en SVG generadas en el build, en blanco al 9 %, con un leve desplazamiento por el cursor.
- Detrás del avatar, dos filas gigantes en Anton: "PORTAFOLIO" en `--lime` y "CREATIVO" en `--fg`, separadas por una estrella de 4 puntas. Corren en sentidos opuestos de forma continua y además se desplazan con el scroll. El `h1` real es invisible ("Portafolio creativo de Adriel Albino Tasayco"); las filas son `aria-hidden`.
- Avatar centrado y apoyado en la base de la pantalla (86 % del alto en escritorio). Alrededor, 8 íconos de herramientas que flotan y se desplazan con el cursor según su profundidad: a la izquierda Figma, Linear, Photoshop y Miro; a la derecha Claude, Rive, ChatGPT e Illustrator. Linear, Rive y Miro solo se ven desde 1200 px (antes no hay espacio a los lados del avatar), así que entre 760 y 1199 px se ven 5. Ningún ícono toca el texto de abajo, la tarjeta de servicios ni la barra.
- Abajo a la izquierda: "Adriel Albino Tasayco" (label lima), la descripción y los botones "Ver proyectos" y "Sobre mí".
- Abajo a la derecha: tarjeta "Servicios" con contador (01 / 05) y el servicio que rota cada 2,2 s con un giro vertical (UI/UX, QA Testing, Branding, Graphic Design, Social Media); abajo, "Diseño + QA" en lima. La lista completa existe para lectores de pantalla.

**Cursor (solo puntero fino)**
- Un foco circular de unos 300 px ilumina en `--lime` las curvas de nivel bajo el cursor.
- Sobre el avatar, un círculo de unos 150 px muestra su versión "wireframe": bordes en lima sobre fondo oscuro (filtro SVG de detección de bordes).

**Scroll**
- El hero mide 200svh (180svh en móvil) y su contenido queda fijo (`sticky`) mientras se recorre.
- El avatar se encoge hasta quedar dentro de una tarjeta centrada (`--surface` con borde lima tenue, esquinas de 20 px), las filas siguen pasando por detrás, el texto inferior, la tarjeta de servicios y los íconos se desvanecen, y al final aparece la firma "Adriel" en lima, estilo plumón: fuente Hurricane con trazo algo engrosado y textura de tinta (filtro SVG `#hero-felt`). El nombre se escribe de izquierda a derecha y al final se dibuja una rúbrica que se afina en las puntas y cruza por debajo. La firma va encima del avatar, sobre la parte baja de la tarjeta; su posición y su tamaño (42 % del ancho de la tarjeta) los calcula el script. La caja del nombre tiene relleno amplio para que la máscara de la animación no recorte la "l" ni la "A", y la firma es invisible hasta que empieza a escribirse.
- Después del hero sigue la tira lima (`Marquee.astro`).

**Móvil (< 760 px)**
- Filas a 24vw arriba, avatar sobre el bloque de texto inferior (con degradado hacia el fondo) y botones a todo el ancho. Sin íconos ni tarjeta de servicios.

**Imagen**
- `src/assets/hero/avatar-adriel.webp`, servida en WebP con anchos de 480, 768 y 1024. Carga `eager` y `fetchpriority="high"`.

---

## 10. Sobre mí (`About.astro`) y Experiencia (`Experience.astro`)

**Experiencia** es una sección propia (`#experiencia`) con línea de tiempo vertical (todas las viñetas) y, a la derecha en MD y mayores, un camino tipo mapa que va del empleo más antiguo (abajo) al actual (arriba), con paradas por año de término. De fondo hay un plano de calles (líneas blancas de baja opacidad, difuminadas en los bordes y por detrás del texto) que representa los caminos no tomados. El círculo del empleo actual emite un pulso en expansión.

**Diseño actual (reemplaza el de dos columnas):** estética tipo ficha. Título "ACERCA DE MÍ:" con subrayado lima; filas NOMBRE / PAÍS / ROL con valores en tipografía manuscrita (Caveat); biografía de dos párrafos; columna 1: SERVICIOS (mismos nombres que los chips del hero) y FORTALEZAS e IDIOMAS; columna 2: HERRAMIENTAS (cada una con su ícono en un cuadro redondeado; orden: Figma, Photoshop, Illustrator, Linear, Claude, ChatGPT, Rive, CapCut, Notion y Miro). A la derecha, una tarjeta con la foto en blanco y negro, una pegatina lima con texto circular y los íconos de redes. [PENDIENTE: enlaces finales de redes]

Las secciones siguientes describen el contenido original.

Dos columnas en LG. Una columna en el resto.

**Columna izquierda**
- Etiqueta: "Acerca de mí".
- Título: "Diseño con criterio".
- Fortalezas en pastillas con borde `--line`: Empatía · Compromiso · Responsabilidad · Autoaprendizaje.
- Idiomas en pastillas: Español (nativo) · Inglés (intermedio-avanzado). La pastilla destacada va en `--lime` con texto `--lime-ink`.

**Columna derecha**
- Nombre completo: Adriel Albino Tasayco.
- Cargo: Diseñador UI/UX | QA Tester | Graphic Designer.
- Texto (tres frases como máximo por bloque, lenguaje concreto):
  - Diseño interfaces para apps y web que son fáciles de usar y se ven bien.
  - Pruebo lo que diseño: detecto bugs y problemas de usabilidad, los reporto en tickets y verifico que cada corrección quede funcional.
  - Trabajo en equipo con desarrolladores y clientes, con metodologías ágiles. [PENDIENTE: revisar textos finales con el autor]

**Software (`Skills.astro`)**: lista de herramientas sin porcentajes. Cada herramienta en una pastilla con borde `--line`.
- Diseño: Figma · Photoshop · Illustrator · Framer · Rive · Miró.
- Testing: [PENDIENTE: herramientas de QA que usa, por ejemplo Linear para tickets o las que domine].
- Los porcentajes se eliminan: no reflejan una medida real.

**Experiencia (`Experience.astro`)**: línea de tiempo vertical con línea en `--line`. El elemento actual va primero y lleva un nodo relleno en `--lime`. Después, en orden manual según el campo `order`. Los demás llevan un nodo con contorno. Formato del periodo: solo año, salvo que se decida agregar meses en todas las entradas.

1. **Sys, Sistemas y Soluciones** · Lima, Perú · 2024 – Actualidad
   - Rediseño UI/UX de los principales productos digitales de la empresa.
   - Pruebas de QA (funcionales, de regresión y de usabilidad) en web, Android e iOS.
   - Piezas de gran formato y merchandising para eventos corporativos.
   - Landing pages y concepto visual.
2. **FractalUp, All-in-One** · España · 2022 – 2026
   - UI/UX de la plataforma y Design System con componentes escalables.
   - Animaciones interactivas en Rive y landing pages.
   - Redes sociales e identidad corporativa.
3. **Disisoft (freelance)** · Perú · 2025
   - Rediseño UI/UX de la aplicación AnalitixGo.
   - Asesoría en diseño UI/UX para mejorar el impacto del producto y la experiencia de usuario.
   - Componentes UI reutilizables y Design System base.
4. **Festiva App (freelance)** · Noruega · 2023 – 2024
   - Interfaces móviles.
   - Recursos visuales y gráficos.
   - Design System base.

---

## 11. Servicios (ELIMINADA: repetía los chips del hero; `Services.astro` ya no existe)

Título: "Qué hago". Seis tarjetas en `--surface`: tres columnas en LG, dos en MD, una en XS. Cada tarjeta tiene un número (01 a 06) en `--lime`, el título y una línea de descripción corta. La tarjeta 01 lleva un borde de 1px en `--lime`; el resto, `--line`.

1. **UI/UX Design**: interfaces para apps móviles y web, desde aplicaciones funcionales hasta landing pages.
2. **QA testing**: pruebas funcionales, de regresión y de usabilidad en web, Android e iOS.
3. **Editorial**: brochures, manuales, revistas y material editorial.
4. **Branding**: logotipos e identidades de marca completas.
5. **Digital Design**: flyers, banners, gráficos digitales y material para impresión.
6. **Social Media**: contenido gráfico para Instagram, YouTube, TikTok y otras plataformas.

---

## 12. Sección QA + IA (`Qa.astro`)

Sección propia, **después de Proyectos**: posiciona el perfil mixto diseño + QA + IA como diferencial. Brief de origen: `seccion-qa-ia.md`.

**Tira horizontal (inspirada en la sección de fotos de landonorris.com):** la sección se queda fija y, al bajar con el scroll, el contenido avanza de derecha a izquierda (1 px de scroll vertical = 1 px de avance). El script mide la tira y le da a la sección el alto necesario. Orden de la tira: cabecera → comparación Figma vs. implementado → pasos 01, 02 y 03 (a distintas alturas) → frase final con resaltado y firma.
- Lo que está lejos del centro se ve apagado (menos opacidad, sin color y un poco más chico) y toma color al llegar al centro. Cada pieza lleva una barrita lima arriba que crece al enfocarla.
- Fondo con curvas de nivel (mismo estilo que el hero) que se desplazan más lento que la tira.
- Abajo: "QA + IA", barra de progreso lima y contador "01 / 06" de la pieza que está en el centro.
- Frase final: "Uso IA también para explorar ideas, hacer mockups y prototipos con Lovable, y siempre reviso el resultado." La parte "y siempre reviso el resultado." se resalta en lima al llegar al centro, y debajo se escribe la firma "Adriel" (Hurricane, con rúbrica) a medida que se acerca.
- Celular: el mismo movimiento; las tarjetas de la comparación se apilan y las piezas ocupan entre 74 y 86 % del ancho.
- Sin JS o con "reducir movimiento": la sección no se fija y la tira se desliza a mano (scroll horizontal), con todo a pleno color.

**Cabecera**: etiqueta "QA + IA" (`.label`), título "Diseño que / llega probado" (Anton grande, la segunda línea en lima) y el subtítulo en `--muted`: "Comparo lo diseñado con lo implementado, detecto lo que se rompe y uso IA para trabajar más rápido, revisando cada resultado."

**Comparación Figma vs. implementado**: rótulo "Figma vs. implementado" y dos tarjetas lado a lado (apiladas en celular). Izquierda "Diseño en Figma" (con logo de Figma), derecha "Implementado". Cada una contiene un `.screen` (16:10; 2:1 en celular) con un mockup esquemático en HTML/CSS (barras, dos campos y un botón, sin texto legible). En el implementado, dos anotaciones con contorno punteado `--lime` y pin numerado: 1 sobre los campos, 2 sobre el botón. Leyenda: "1 Espaciado distinto al diseño" y "2 Botón con forma y color distintos". El `.screen` puede recibir una `<Image>` real con la misma proporción sin tocar el layout.

**3 pasos**, cada uno en su tarjeta, a distintas alturas dentro de la tira:
- **01 Detectar**: Casos, pruebas manuales y API. Logos: Figma, Postman.
- **02 Documentar**: La IA ordena, yo reviso. Logos: Linear, Trello, Claude, ChatGPT, Gemini. Borde `--lime` y chip "IA".
- **03 Verificar**: Regresión tras cada fix. Logo: Linear.

**Logos**: SVG de `simple-icons` (Figma, Postman, Linear, Trello, Claude, Gemini). ChatGPT no está en simple-icons: se usa el nudo extraído del ícono oficial (`src/assets/qa/chatgpt-glyph.webp`, servido en WebP con `getImage`) como máscara CSS. Cuadro de 30 px con glifo de 18 px, monocromo `--muted` (los de IA en `--lime`) y color de marca al pasar el cursor. Cada logo con `role="img"` y `aria-label`. Lovable no tiene logo en el proyecto: solo aparece en texto.

Fuera de alcance: automatización de pruebas, cifras, certificaciones, clientes, caso de estudio extenso y ticket de ejemplo.

---

## 13. Proyectos (`Projects.astro`, `ProjectCard.astro`, `ProjectDialog.astro`)

Título: "Trabajo seleccionado".

**Filtros**: Todos, UI/UX, Editorial, Brand Identity, Digital Design, Social Media. Pastillas con `aria-pressed`. La activa va en `--lime` con texto `--lime-ink`; las demás, con contorno `--line`.

**Cuadrícula**: tres columnas en LG, dos en MD, una en XS. Cada tarjeta sobre `--surface` tiene imagen 4:3, categoría en `--lime`, cliente y año en `--muted`, título y frase corta.

**Diálogo**: `<dialog>` nativo, fondo `--surface`. Muestra categoría, año, título, frase y dos bloques: el primero con borde `--line` y texto `--fg`, el segundo con fondo `--lime` y texto `--lime-ink`. En proyectos **UI/UX** son **Problema** y **Solución** (caso de estudio, 2 frases cada uno; campos `problem` y `solution`). En el resto (Editorial, Brand Identity, Digital Design, Social Media) son **De qué se trata** y **Qué hice** (campos `about` y `done`); el esquema exige el par que corresponde a cada categoría. Después van las herramientas y, si existen, los mockups en galería. Se cierra con el botón, Escape o clic en el fondo. Al abrir, el foco va al botón de cerrar.

**Color de app y vida en las tarjetas:** cada proyecto UI/UX con portada usa el campo `brand` (color principal de la app: InvenSys #92FF67, Festiva #FF4081, Cochera App #5654D2, PlanSys Web #2A4BB0, Todo a la luz #D9381E, Gianca #D8CE44, Vida en Cristo #14C2A6, Flyers y afiches #FF8A1F, Keropi Miniaturas #F8B800, Keropi piezas para redes #30A8E0) para un fondo en degradado vertical de un tono más intenso del mismo color arriba (sin pasar por negro, calculado en `src/lib/color.ts`) a uno más claro abajo; la composición de teléfonos flota suavemente y, al pasar el cursor, crece, el degradado se desplaza, la tarjeta brilla con el color de la app y el isotipo rebota (sin movimiento con `prefers-reduced-motion`). El mismo degradado se usa en el banner del diálogo.

**Isotipo de app:** los proyectos UI/UX muestran en la esquina inferior izquierda de la miniatura el isotipo de la app dentro de un cuadro redondeado (campo `icon`), para indicar que son productos reales. [Festiva usa solo las barras horizontales fucsia de la "E" y Cochera App la camioneta recortada sobre un fondo violeta; InvenSys es un extracto de su pantalla]

**Mockups en proyectos UI/UX** (InvenSys, Festiva, Cochera App, PlanSys Web , el editorial Todo a la luz, la identidad Gianca los banners de Vida en Cristo (6 piezas 16:9 para proyección), Flyers y afiches (6), Keropi Miniaturas (8) y Keropi piezas para redes (6) ya implementados; todos los proyectos tienen portada, banner y galería (Gianca incluye mockups de ejemplo con el logotipo aplicado sobre plantillas fotográficas reales (base en portafolio-imagenes/Gianca/base/): panel interior del restaurante, panel circular en la fachada y polo blanco del personal, más stickers) (los editoriales no llevan isotipo; su galería se titula "Piezas"): portada 4:3, banner con composición y galería continua de 12 pantallas que avanza sola de derecha a izquierda, se pausa con el cursor y se arrastra con el mouse (con el dedo se desliza); sin movimiento automático con `prefers-reduced-motion`;  en `src/assets/projects/invensys/`; el resto sigue con marcador)
- Cada proyecto UI/UX muestra de 3 a 4 pantallas en marco de teléfono, en una fila, o en escritorio/móvil para web.
- Flujo corto de 3 a 5 pasos cuando aplique.
- Antes y después cuando sea un rediseño.
- Ruta de archivos: `src/assets/mockups/<slug>/`. Mientras no existan, se muestra un bloque punteado con el texto "Mockup pendiente" y el número de pantallas esperadas.
- Trabajos de cliente sin permiso de publicación se marcan como "Concepto" o "Rediseño propio".

**Filtro y diálogo** van en el `<script>` de `Projects.astro`, no requieren framework.

**Contenido de proyectos**: vive en `src/content/projects/`. Cada archivo sigue el esquema de la sección 15.

**Textos cortos**: cada caso tiene frase, problema y solución de una línea cada uno. Sin párrafos largos en la tarjeta.

**Impacto**: el campo `highlight` es opcional. Solo se usa con un dato verificable: un paso de flujo que se redujo, un número de pantallas diseñadas o un tiempo de entrega. Sin cifras inventadas. [PENDIENTE: datos de impacto por proyecto, si el autor los confirma]

### Lista de proyectos

**UI/UX**
1. **InvenSys** · Gestión de inventarios · 2024 · Producto de SYS
   - Frase: Inventario al día, incluso sin conexión.
   - Problema: El stock se llevaba en hojas de cálculo y mensajes sueltos. Los conteos no cuadraban, los productos eran difíciles de ubicar y los errores terminaban en pérdidas.
   - Solución: Diseñé una app que reúne escaneo, ubicaciones y sincronización en un solo flujo. Funciona también sin conexión y actualiza el inventario al recuperar la señal, para que el equipo siempre trabaje con datos al día.
   - Herramientas: Figma, Photoshop.
   - Dato destacado: 100% sincronizado.
   - Mockups: 3 a 4 pantallas (escaneo, ubicaciones, modo sin conexión).
2. **Festiva** · Entretenimiento · 2024
   - Frase: Descubre dónde está la fiesta.
   - Problema: La información de fiestas y eventos estaba dispersa entre redes sociales y chats. Saber qué había, dónde y con quién obligaba a buscar en varios lugares.
   - Solución: Diseñé una plataforma que reúne eventos, locales y artistas en un solo lugar. Con mapa y categorías, cada persona encuentra rápido el plan que busca cerca de donde está.
   - Herramientas: Figma, Photoshop.
   - Mockups: 3 a 4 pantallas (inicio, mapa, detalle del evento).
3. **Cochera App** · Estacionamientos · 2024
   - Frase: Encuentra espacio antes de llegar.
   - Problema: Los conductores no sabían si había espacio antes de llegar. Eso generaba congestión en la entrada, vueltas innecesarias y tiempo perdido, y los administradores no tenían una vista clara de la ocupación.
   - Solución: Diseñé una app con dos perfiles: los conductores ven los espacios disponibles y las tarifas, y reciben su ticket con QR; los administradores gestionan los espacios y los tickets desde el mismo sistema.
   - Herramientas: Figma, Photoshop.
   - Mockups: 3 a 4 pantallas (búsqueda, disponibilidad, ticket QR).
4. **PlanSys Web** · Recursos Humanos · 2025 · Producto de SYS
   - Frase: Tu información laboral en un solo lugar.
   - Problema: Préstamos, vacaciones y novedades del personal estaban repartidos en distintos sistemas. Los trabajadores no sabían dónde consultar su información y los administradores perdían tiempo cruzando datos.
   - Solución: Diseñé un panel web centralizado con vistas para trabajadores y administradores. Cada persona consulta lo suyo en un solo lugar y el equipo de Recursos Humanos gestiona todo sin cambiar de sistema.
   - Herramientas: Figma.
   - Mockups: escritorio y móvil, antes y después.

**Editorial**
5. **Todo a la luz** · Movimiento Tabú · 2020 – 2026
   - Frase: Hablar de lo que incomoda.
   - De qué se trata: Línea editorial de Movimiento Tabú que habla, para padres, de los temas incómodos que suelen evitarse en casa y en la iglesia.
   - Qué hice: Diseñé revistas, artículos y folletos, con estadísticas e infografías claras que hacen cada tema fácil de leer.
   - Herramientas: diseño editorial.
   - Mockups: páginas de revista y folleto. [PENDIENTE: confirmar si puede mostrarse públicamente]

**Brand Identity**
6. **Gianca** · Restaurante · 2021
   - Frase: Postres, jugos y sándwich con identidad propia.
   - De qué se trata: Restaurante de postres, jugos y sándwich que necesitaba una marca cálida y reconocible desde su apertura.
   - Qué hice: Creé el logotipo y lo apliqué en el vaso, la van de reparto y la papelería completa, además de ejemplos en el local y en el uniforme del personal.

**Digital Design**
7. **Vida en Cristo** · Centro de Desarrollo Familiar
   - Frase: Banners para cada reunión de la semana.
   - De qué se trata: Centro de Desarrollo Familiar con reuniones durante toda la semana, cada una con su propia actividad.
   - Qué hice: Diseñé una serie de banners para proyección, con estilo unificado y el horario siempre visible.
8. **Flyers y afiches** · Varios clientes
    - Frase: Piezas para eventos, aniversarios y graduaciones.
    - De qué se trata: Encargos de distintos clientes para eventos, aniversarios y graduaciones, cada uno con un tono propio.
    - Qué hice: Diseñé flyers y afiches adaptados a cada ocasión, desde piezas tipo cómic hasta agendas semanales.

**Social Media**
9. **Keropi Plus · Miniaturas** · Podcast y noticias
    - Frase: Miniaturas de YouTube que invitan a dar clic.
    - De qué se trata: Keropi Plus es un canal de podcast y noticias en YouTube cuyos videos debían destacar en un feed saturado.
    - Qué hice: Diseñé miniaturas con tipografía fuerte, recortes y colores de contraste que invitan a dar clic.
10. **Keropi Plus · Piezas para redes** · Noticias
    - Frase: Noticias y reacciones listas para publicar.
    - De qué se trata: Keropi Plus publica noticias y reacciones en Instagram y Facebook, donde cada pieza compite por ser compartida.
    - Qué hice: Diseñé flyers con formato de noticia y títulos de alto impacto, listos para publicar.

**Imágenes de proyectos**: relación 4:3, en `src/assets/projects/`. Si no existen, usa un bloque `--surface` con el título en texto y una franja de 6px del color del caso.

Color de caso (franja de 6px, nunca de fondo de texto): InvenSys verde, Festiva coral, Cochera App violeta, PlanSys azul profundo, Todo a la luz coral, Gianca naranja, Vida en Cristo turquesa (#14C2A6), Flyers naranja (#FF8A1F), Keropi Miniaturas amarillo (#F8B800), Keropi redes azul (#30A8E0).

---

## 14. Contacto (`Contact.astro`) y pie (`Footer.astro`)

**Diseño actual:** "Contacto" y "Escríbeme" se fusionaron en una sola sección. Columna izquierda: título "Trabajemos juntos", subtítulo "Si tienes una idea, una marca o un proyecto en mente, cuéntamelo." y los datos (correo, WhatsApp, Behance, Instagram) con íconos de copiar y abrir junto al valor, sin botón "Escríbeme". Columna derecha: una tarjeta "Escríbeme por WhatsApp" con un botón `--lime` "Abrir WhatsApp" que lleva a `https://wa.me/51955003641` con un mensaje inicial ya escrito, en una pestaña nueva. Ya no hay formulario ni `.env`. El pie se rediseñó (ver "Footer actual" abajo). Los datos de contacto y el enlace de WhatsApp viven en `src/data/contact.ts`, compartido con el footer. [PENDIENTE: tiempo de respuesta, que se quitó junto con el botón]

### Footer actual (inspirado en el footer de landonorris.com)
- Resplandor lima que sube desde el borde inferior de la página, detrás de un panel `--surface` con esquinas redondeadas y una pestaña curva en el centro del borde superior.
- Curvas de nivel de fondo que se iluminan en lima bajo el cursor (solo con mouse).
- Frase grande en Anton: "Hagamos **algo** / que se **note**." (las palabras en negrita, en lima). Al entrar el footer, cada palabra sube desde abajo y encima se escribe la firma "Adriel" (Hurricane con textura de plumón y rúbrica).
- Avatar de Adriel al centro, que sube desde abajo a medida que el footer entra en pantalla, con el borde inferior apenas difuminado. Termina justo encima de la franja de herramientas: ni los logos ni el botón lo tapan. Su ancho (hasta 500 px) se calcula con el alto de la pantalla para que el panel quepa entero y el avatar no toque la frase.
- Columna izquierda "Secciones" (Inicio, Sobre mí, Experiencia, Proyectos, QA y Contacto en lima) y columna derecha "Sígueme" (Behance, Instagram, WhatsApp, Correo). Las dos columnas quedan centradas verticalmente entre sí y separadas de la franja de herramientas. Enlaces en Anton en mayúsculas; al pasar el cursor el texto sube y entra una copia en lima.
- Franja que se desplaza sin parar con las herramientas (ícono en gris + nombre), debajo del avatar.
- Botón lima "Escríbeme por WhatsApp ↗" al centro de la barra inferior, debajo del avatar (nunca le tapa la cara): abre `wa.me` con el mensaje inicial en una pestaña nueva. En celular va debajo de los enlaces.
- Barra inferior: "© 2026 Adriel Albino Tasayco. Todos los derechos reservados." a la izquierda, el botón de WhatsApp al centro y "Volver arriba ↑" a la derecha. En celular va debajo del avatar.
- Con "reducir movimiento" todo aparece quieto y la franja no se mueve.

Lo siguiente describe el diseño original.

### Sección Contacto
Título: "Trabajemos juntos". Dos columnas en LG.

- Texto: "Cuéntame sobre tu proyecto y te respondo pronto."
- Botón principal "Escríbeme" (lleva al formulario) y, debajo, una línea: "[PENDIENTE: tiempo de respuesta, por ejemplo 24 a 48 horas]".
- Filas con etiqueta, valor y acción, separadas por `--line`:
  - Correo: adriel.designstudio@gmail.com, botón "Copiar".
  - WhatsApp: +51 955 003 641, botón "Copiar".
  - Behance: behance.net/adrielalbino, enlace "Abrir" en nueva pestaña (`rel="noopener"`).
  - Instagram: @adrieloficial02, enlace "Abrir" en nueva pestaña (`rel="noopener"`).
- Los botones de copiar usan `navigator.clipboard.writeText` dentro del clic. Si falla, se selecciona el texto. El botón muestra "Copiado" durante 2 segundos.

### Pie de página
Fondo `--surface`, con borde superior `--line`. Dos columnas en LG: texto a la izquierda y tarjeta de WhatsApp a la derecha. Una columna en el resto.

**Columna izquierda**
- Título: "Escríbeme".
- Texto: "Si tienes una idea, una marca o un proyecto en mente, cuéntamelo."
- Correo y WhatsApp como texto seleccionable.

**Botón de WhatsApp (reemplaza al formulario)**

Dentro de una tarjeta `--surface`. Encabezado "Escríbeme por WhatsApp" (Anton, tamaño de título de proyecto), una línea en `--muted`: "Cuéntame qué tienes en mente y conversamos directo por chat." y el botón "Abrir WhatsApp" en `--lime` con el ícono de WhatsApp (ancho completo en móvil). Enlace: `https://wa.me/51955003641?text=` con "Hola Adriel, vi tu portafolio y me gustaría conversar sobre un proyecto.", `target="_blank"` y `rel="noopener"`. No usa servidor ni variables de entorno.

**Barra inferior**
- "© 2026 Adriel Albino Tasayco. Todos los derechos reservados."
- Enlaces: Sobre mí, Experiencia, QA, Proyectos, Contacto.
- Botón "Volver arriba" a `#inicio`.

---

## 15. Esquemas de contenido

`src/content/config.ts` con Zod:

**projects**
```
title: string
category: enum ['UI/UX', 'Editorial', 'Brand Identity', 'Digital Design', 'Social Media']
client: string
year: string
hook: string                 // frase corta, una línea
problem: string              // una línea
solution: string             // una línea
tools: string[]
highlight?: string           // solo dato verificable, opcional
accent: string               // un solo color hex, para la franja de 6px
cover?: image                // opcional, en src/assets/projects/
mockups?: string             // carpeta en src/assets/mockups/<slug>/, opcional
mockupCount?: number         // pantallas esperadas, para el marcador pendiente
order: number
```

**experience**
```
role: string
company: string
location: string
period: string               // "2024 – Actualidad", "2022 – 2026", "2025"
current: boolean             // true solo para el empleo actual
items: string[]              // máximo 3 por empleo
order: number                // orden manual; el current va primero
```

Regla de orden de experiencia: primero el elemento con `current: true`; después, todos los demás por `order` ascendente. El `startYear` ya no define el orden. Si un empleo tiene `current: true`, su nodo va relleno.

---

## 16. Imágenes y rendimiento

- Todas las imágenes pasan por `astro:assets`. Formatos AVIF y WebP, con PNG solo cuando hay transparencia.
- Pesos máximos: 250 KB por imagen de grilla, 600 KB para el hero.
- `loading="lazy"` en todo, excepto las imágenes del hero (`eager`).
- Cada imagen tiene `width`, `height` o `aspect-ratio` para evitar saltos.
- Fuentes con `display=swap` y `preconnect` a Google Fonts.
- El JavaScript total debe quedar por debajo de 15 KB. Sin librerías externas.
- Meta: Lighthouse de 90 o más en rendimiento, accesibilidad y SEO, en móvil.

---

## 17. Responsive

Probar en estos anchos, en vertical y horizontal: 360×780, 390×844, 412×915, 768×1024, 1024×1366, 1280×800, 1440×900, 1920×1080, 844×390.

Criterios:
- Sin desplazamiento horizontal en ningún ancho.
- La barra flotante no tapa el título del hero.
- La imagen del hero no tapa el texto.
- Ninguna imagen se deforma.
- El título "PORTAFOLIO / CREATIVO" no se corta y mantiene sus dos líneas en todos los anchos.
- Los marcos de mockup no se salen del contenedor en XS.
- El botón de WhatsApp se alcanza con teclado y abre el chat en móvil y escritorio.

---

## 18. Accesibilidad

- Contraste AA en todo el texto. Verificar `--muted` sobre `--base` y `--lime-ink` sobre `--lime`.
- Ningún texto blanco sobre lima. Ningún texto lima sobre lima.
- Foco visible en todos los elementos interactivos.
- Orden de lectura del DOM correcto, aunque los elementos flotantes se vean en otra posición.
- Imágenes decorativas con `alt=""`. Imágenes de proyecto y mockups con texto alternativo descriptivo.
- `prefers-reduced-motion` respetado en todas las animaciones.
- Las áreas táctiles tienen al menos 44px.

---

## 19. Despliegue

- Repositorio en GitHub.
- Proyecto en Vercel, detectado como Astro. Salida estática.
- Dominio: pendiente de confirmar.

---

## 20. Orden de trabajo

1. Crear el proyecto Astro con TypeScript estricto y verificar que `npm run build` funciona.
2. Configurar `tokens.css`, `global.css` y `Base.astro`, con las fuentes.
3. Crear `content/config.ts` y los archivos de proyectos y experiencia con el contenido de este documento.
4. Construir `SmokeBg` y `Nav` con sus comportamientos.
5. Construir `Hero`, con el avatar, las filas de texto y las animaciones.
6. Construir `About` y `Experience`.
7. Construir `Projects`, `ProjectCard` y `ProjectDialog`, con filtro, diálogo y marcadores de mockup.
8. Construir `Qa` (QA + IA): tira horizontal con la comparación Figma vs. implementado, los 3 pasos con logos y la frase final.
9. Construir `Contact` (con el botón de WhatsApp) y `Footer`.
10. Revisar responsive en todos los anchos de la sección 17.
11. Revisar accesibilidad y rendimiento de las secciones 16 y 18.
12. Desplegar en Vercel y configurar la variable de entorno.
13. Entregar un reporte con lo que quedó pendiente.

---

## 21. Reporte final

Al terminar, entrega en este orden:
- Lo que se construyó y dónde está cada parte.
- Los marcadores `[PENDIENTE]` que quedaron, con su ubicación.
- Los resultados de `npm run build` y de Lighthouse.
- Lo que no se pudo verificar, por ejemplo la apertura del chat de WhatsApp en un dispositivo real.

---

## 22. Pendientes del contenido

- Confirmar el verde lima exacto (propuesta: `#C6F432`) y el fondo oscuro (propuesta: `#121411`).
- Confirmar la tipografía Anton y Montserrat en el archivo original.
- Elegir qué proyecto va en el hero.
- Confirmar los titulares y la solución de InvenSys.
- Confirmar si el proyecto "Todo a la luz" puede mostrarse públicamente.
- Confirmar si el logotipo de Gianca se escribe con C.
- Entregar las imágenes de mockups y de portadas en las carpetas de `src/assets/`.
- Opcional: capturas reales anonimizadas (diseño e implementación) para reemplazar el mockup esquemático de la sección QA + IA.
- Confirmar el tiempo de respuesta para el contacto.
- Confirmar si los periodos de experiencia llevarán meses o solo años.
- Confirmar el dominio.
- (Resuelto) La imagen del hero es el avatar; una composición de pantallas queda como opción futura.
