# tw-r1-sempere

Ficha de un producto tecnológico (auriculares inalámbricos) al estilo de una tienda online, hecha con **React** (Vite) y **Tailwind CSS 4**. Ejercicio TW-R1 de la tarea 1 (nivel fácil) de Desarrollo de Interfaces.

Muestra una galería de imágenes con miniaturas, la información del producto con selector de color, una tabla de especificaciones técnicas y tres opiniones de clientes. Es responsive (móvil, tablet y escritorio). Todos los datos (producto, colores, especificaciones, opiniones) son de ejemplo.

## Requisitos previos

- Node.js en versión LTS (Vite 8 necesita Node 20.19 o superior) y npm.
- Git.

## Instalación y ejecución

El proyecto está dentro de la carpeta `app/`.

1. Clonar el repositorio y entrar en la carpeta del proyecto:

   ```bash
   git clone <url-del-repositorio>
   cd tw-r1-sempere/app
   ```

2. Instalar las dependencias:

   ```bash
   npm install
   ```

3. Poner el proyecto en marcha en modo desarrollo:

   ```bash
   npm run dev
   ```

   Después hay que abrir en el navegador la dirección que indica la terminal (normalmente http://localhost:5173).

La carpeta `node_modules` no se sube al repositorio; se genera con `npm install`.

## Tecnologías

- React 19 con componentes de función y el hook `useState`
- Vite
- Tailwind CSS 4 (plugin `@tailwindcss/vite`)
- No hay CSS propio: `index.css` solo contiene `@import "tailwindcss";` y todo el diseño se hace con clases de utilidad.

## Estructura de componentes

```
app/src/
├── main.jsx                 Punto de entrada; importa index.css
├── App.jsx                  Monta la página; agrupa Gallery y ProductInfo en una rejilla
├── index.css                Solo @import "tailwindcss";
└── components/
    ├── Header.jsx           Cabecera fija con logo y menú; hamburguesa en móvil
    ├── Gallery.jsx          Imagen principal y miniaturas
    ├── ProductInfo.jsx      Nombre, precio, valoración, descripción y selector de color
    ├── Estrellas.jsx        Estrellas de valoración (las usan ProductInfo y Reviews)
    ├── Specs.jsx            Tabla de especificaciones técnicas
    └── Reviews.jsx          Tres opiniones de clientes en tarjetas
app/public/images/           Imágenes SVG de relleno de la galería
```

- **Estado:** `Header` guarda con `useState` si el menú móvil está abierto; `Gallery` guarda el índice de la miniatura seleccionada; `ProductInfo` guarda el índice del color elegido.
- **Paso de datos:** `Specs`, `Reviews` y `Gallery` recorren un array de datos con `.map()` y `key`. `Estrellas` recibe la valoración por la prop `valor`.
- **Diseño responsive:** el menú pasa de hamburguesa a horizontal desde `md:`; galería e información van apiladas y pasan a dos columnas con `lg:grid-cols-2`; las opiniones usan 1, 2 y 3 columnas con `md:` y `lg:`.
- **Estados interactivos:** los enlaces y botones llevan `hover:` y `focus:`.

## Ampliaciones realizadas

- **Contador de unidades** en `ProductInfo.jsx`: botones + y − con `useState` (de 1 a 10, con los botones desactivados en los límites) y total calculado según la cantidad.
- **Transiciones** con `transition` y `duration-*` en enlaces, botones, miniaturas, filas de la tabla y tarjetas de opiniones.

## Uso de inteligencia artificial

Parte del código se ha desarrollado con ayuda de **Claude Code** (Anthropic), revisándolo y probándolo paso a paso:

- Estructura inicial del proyecto, configuración de Tailwind y limpieza de la plantilla de Vite.
- Este README.
- Resolución de dudas sobre el proyecto y explicaciones de cómo funciona el código.