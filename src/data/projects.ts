export interface Project {
  name: string;
  tagline: string;
  description: string;
  demo: string;
  repo: string;
  accent: 'peach' | 'green' | 'yellow' | 'sky' | 'mauve';
  tech: string[];
  highlights: string[];
}

export const projects: Project[] = [
  {
    name: 'Ledgr',
    tagline: 'Tus finanzas, sin hojas de cálculo.',
    description:
      'Gestor de finanzas personales full-stack: cuentas con JWT, CRUD de transacciones, presupuestos mensuales con alertas por color, recurrentes con generación automática y dashboard con gráficas. La demo trae un usuario showcase con datos de ejemplo.',
    demo: 'https://ledgr.cristiansg.dev',
    repo: 'https://github.com/CristianSG2/ledgr',
    accent: 'green',
    tech: ['React 18', 'TypeScript', 'Vite', 'Spring Boot 3', 'Java 21', 'PostgreSQL', 'Flyway', 'Railway'],
    highlights: [
      '71 tests: 50 en backend (JUnit 5, Mockito, MockMvc) y 21 en frontend (Vitest, Testing Library)',
      'JWT con el userId extraído siempre del token, nunca del body de la petición',
      'Presupuestos mensuales con alertas por color según el porcentaje consumido',
      'Recurrentes con generación automática lazy al entrar en cada mes',
    ],
  },
  {
    name: 'ReadOn',
    tagline: 'Letterboxd, pero para libros.',
    description:
      'Aplicación web de seguimiento y reseña de lecturas con autenticación propia, gestión de usuarios, integración con la Google Books API, temas Catppuccin, control de estado de lectura, ratings y reseñas, tests automatizados y seeders de demo.',
    demo: 'https://readon.cristiansg.dev',
    repo: 'https://github.com/CristianSG2/ReadOn',
    accent: 'peach',
    tech: ['Laravel 11', 'PHP 8.2', 'PostgreSQL', 'Blade', 'SCSS + Vite', 'Docker / DDEV', 'Google Books API'],
    highlights: [
      'Temas Catppuccin con toggle dark y light persistente',
      'Autenticación manual sin dependencias externas: sin Jetstream ni Breeze',
      'Integración completa con Google Books API para búsqueda y metadatos',
      '16 tests automatizados y seeders de datos de demo incluidos',
    ],
  },
  {
    name: 'SurtiGo',
    tagline: 'La gasolinera o el punto de carga más barato, cerca de ti.',
    description:
      'Comparador de precios de gasolineras y puntos de recarga eléctrica cercanos, con geolocalización, mapa interactivo y filtros dinámicos por combustible, marca, tipo de conector y potencia.',
    demo: 'https://surtigo.cristiansg.dev',
    repo: 'https://github.com/CristianSG2/surtigo',
    accent: 'mauve',
    tech: ['Vue 3', 'Vite', 'TypeScript', 'Leaflet', 'Vercel Functions'],
    highlights: [
      'Geolocalización del usuario para mostrar primero las opciones más cercanas',
      'Mapa interactivo con Leaflet y filtros por combustible, marca, conector y potencia',
      'Comparativa de precios para elegir la opción más barata, en combustión y en eléctrico',
      'Backend serverless con Vercel Functions, sin infraestructura propia que mantener',
    ],
  },
  {
    name: 'rutameteo',
    tagline: 'El tiempo por tramos en tu ruta.',
    description:
      'Calcula la ruta real por carretera, estima la hora de llegada a cada punto y consulta el tiempo que hará allí a esa hora exacta. Origen, destino, paradas opcionales y hora de salida.',
    demo: 'https://rutameteo.cristiansg.dev',
    repo: 'https://github.com/CristianSG2/rutameteo',
    accent: 'sky',
    tech: ['Vue 3', 'Vite', 'Leaflet.js', 'SCSS', 'Open-Meteo', 'OSRM'],
    highlights: [
      'Ruta real por carretera con tiempos de llegada precisos tramo a tramo',
      'Temperatura, lluvia, viento y visibilidad en cada tramo',
      'Autocompletado de direcciones con calles y puntos de interés',
      'Cero backends propios y cero API keys: todo corre en el cliente',
    ],
  },
  {
    name: 'Efeméride Diaria',
    tagline: 'Cada día un evento histórico. Adivina el año.',
    description:
      'Juego web diario al estilo Wordle: un evento histórico real con foto y pista, teniendo que adivinarse el año. El contenido se renueva solo cada día, sin intervención manual y sin base de datos.',
    demo: 'https://efemeride.cristiansg.dev',
    repo: 'https://github.com/CristianSG2/efemeride',
    accent: 'yellow',
    tech: ['React 18', 'TypeScript', 'Vite', 'Node', 'GitHub Actions'],
    highlights: [
      'Job diario por cron que consulta Wikipedia y filtra por relevancia y calidad de imagen',
      'Enmascarado de años en la pista para no hacer spoiler de la respuesta',
      'Sin base de datos: los datos se sirven como JSON estático',
      'Partida, racha y récord en localStorage; tests con Vitest',
    ],
  },
];
