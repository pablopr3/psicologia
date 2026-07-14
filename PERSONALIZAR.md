# Guía de personalización · Serena Psicología

Checklist para adaptar la plantilla a cada cliente. Busca y sustituye estos valores:

## 1. Datos del cliente (index.html + páginas legales)

| Qué | Dónde | Valor actual |
|---|---|---|
| Nombre del centro | Todo el sitio | `Serena Psicología` |
| Nombre profesional | Sección "El centro" | `Lucía Navarro` |
| Nº colegiada | Sección "El centro" + aviso-legal.html | `M-00000` |
| Teléfono | Contacto, WhatsApp, schema | `+34 600 000 000` |
| Email | Contacto + schema | `hola@serenapsicologia.es` |
| Dirección | Contacto + schema + legales | `Calle de la Calma 12, 1ºB · Madrid` |
| Dominio | `<link rel="canonical">` + Open Graph | `https://serenapsicologia.es/` |
| Enlace del mapa | `contact__map` en index.html | Google Maps con la dirección real |
| Precios | Sección "Tarifas" | 60 € / 220 € / 75 € |
| Placeholders legales | aviso-legal.html, privacidad.html, cookies.html | Marcados en amarillo `[ASÍ]` |

## 2. Servicios externos (5-10 min cada uno)

**Formulario → Formspree** (gratis hasta 50 envíos/mes)
1. Crea cuenta en formspree.io → New form
2. Copia el ID (p. ej. `xkgwabcd`)
3. En `index.html`, sustituye `TU_ID_FORMSPREE` por el ID
   (mientras no se cambie, el formulario funciona en modo demo)

**Citas → Calendly** (gratis)
1. Crea cuenta en calendly.com → evento "Primera consulta" (15 min)
2. Sustituye `TU_USUARIO_CALENDLY` en los 3 enlaces de `index.html`

**WhatsApp**
- Sustituye `34600000000` en el botón flotante y en el enlace de contacto

## 3. Imágenes

- Hero desktop: `assets/hero-v2.webp` + `hero-v2.jpg` (1536×1024, original en `hero-src.png`)
- Hero móvil/tablet: `assets/hero-vert.webp` + `hero-vert.jpg` (vertical, original en `hero-mobile.png`)
- Foto "Sobre mí": sustituir la URL de Pexels por foto real del profesional
  (640×760 px aprox.; hay fallback local en `assets/placeholder-about.svg`)
- Avatares de testimonios: URLs de randomuser.me → fotos reales o iniciales
  (fallbacks en `assets/avatar-1/2/3.svg`)
- Quitar la etiqueta "Foto de ejemplo" (`.about__photo-note` en index.html)

## 4. Antes de publicar

- [ ] Rellenar placeholders amarillos de las 3 páginas legales
- [ ] Sustituir las fotos de demo enlazadas (Pexels/RandomUser) por archivos propios:
      son peticiones a terceros que envían la IP del visitante (RGPD)
- [ ] El banner de cookies ya funciona solo; si se añade analítica,
      condicionarla a `window.cookieConsent === "accepted"`
- [ ] Verificar teléfono del pie: línea 024 (dejar, es el teléfono nacional)
- [ ] Cambiar `og:image` si cambia el dominio/imagen
- [ ] Probar formulario real y calendario
- [ ] Añadir Google Search Console + sitemap si se desea SEO activo

## 5. Variantes (plantilla multi-cliente / multi-ciudad)

1. Duplica la carpeta completa por cliente
2. Cambia los datos de la tabla del punto 1 (buscar y reemplazar)
3. Ajusta la paleta en `styles.css` → variables `:root` (7 colores)
4. Para otra ciudad: cambia "Madrid" en título, description, schema y contacto
