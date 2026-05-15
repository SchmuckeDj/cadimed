# Cadimed – Landing Page

## Estructura del proyecto

```
landingpage/
├── index.html              ← Página principal (ensamblaje de todos los componentes)
│
├── css/
│   ├── variables.css       ← Design tokens (colores, radios, sombras)
│   ├── base.css            ← Reset, tipografía, botones compartidos, animaciones
│   ├── navbar.css          ← Barra de navegación fija
│   ├── hero.css            ← Sección hero principal
│   ├── services.css        ← Tarjetas de servicios y tabs
│   ├── benefits.css        ← Sección beneficios + CTA strips
│   ├── social-proof.css    ← Seguros y testimonios
│   └── footer-contact.css  ← FAQ, contacto, mapa, footer, botón WhatsApp flotante
│
├── components/
│   ├── navbar.html         ← Navegación
│   ├── hero.html           ← Hero section
│   ├── services.html       ← Servicios (diagnósticos + especialidades)
│   ├── benefits.html       ← Beneficios
│   ├── cta-strips.html     ← Banners CTA (2 variantes)
│   ├── insurance.html      ← Seguros aceptados
│   ├── testimonials.html   ← Testimonios de pacientes
│   ├── faq.html            ← Preguntas frecuentes
│   ├── contact.html        ← Contacto + mapa embebido
│   └── footer.html         ← Footer + WhatsApp flotante
│
└── js/
    └── main.js             ← Scroll reveal, tabs, FAQ accordion, nav highlight, mobile menu
```

## Cómo usar

Abre `index.html` directamente en el navegador. No requiere servidor ni build.

## Para agregar un nuevo servicio

Edita `components/services.html` y agrega una card dentro del tab correspondiente:

```html
<div class="service-card">
  <div class="sc-icon">🩺</div>
  <div>
    <div class="sc-name">Nuevo servicio</div>
    <div class="sc-type">Categoría</div>
  </div>
</div>
```

## Para agregar un nuevo seguro

Edita `components/insurance.html`:

```html
<div class="insurer-badge">🏥 Nombre del Seguro</div>
```

## Para cambiar colores

Edita `css/variables.css`. Todos los estilos usan variables CSS, el cambio se propaga globalmente.

## Para cambiar el número de WhatsApp

Busca `18093758000` con Ctrl+H en `index.html` y reemplaza por el nuevo número (formato internacional sin +).

## Próximos pasos recomendados

- Migrar a un SSG (Astro, 11ty) si se quieren includes reales de los componentes HTML
- Agregar imágenes reales del centro médico
- Conectar el formulario de contacto a un servicio (Formspree, Netlify Forms)
- Agregar Google Analytics / Meta Pixel
