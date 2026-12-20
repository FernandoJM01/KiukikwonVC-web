# Documentación Técnica del Sistema Kiukikwon

## 1. Resumen del Proyecto
Kiukikwon es una plataforma web de alto rendimiento diseñada para una academia de artes marciales. El sistema combina una interfaz de usuario inmersiva con una gestión de contenidos dinámica a través de un CMS (Content Management System), permitiendo una experiencia premium y escalable.

---

## 2. Arquitectura de Software

La aplicación sigue una arquitectura moderna de **Single Page Application (SPA)** basada en React.js, integrando servicios externos para la persistencia de datos y comunicación.

### 2.1. Stack Tecnológico
- **Frontend Core**: React.js (v18.2)
- **Gestión de Contenidos**: Sanity.io (Headless CMS)
- **Animaciones e Interactividad**:
  - **GSAP**: Animaciones complejas de línea de tiempo.
  - **Framer Motion**: Transiciones de componentes y estados de hover.
  - **OGL**: Renderizado de efectos visuales avanzados (Canvas/WebGL).
- **Estilos**: Vanilla CSS con un enfoque en diseño responsivo avanzado (`react-responsive`).
- **Comunicación**: EmailJS para la gestión de formularios de contacto sin backend propio.

### 2.2. Flujo de Datos
El sistema utiliza el cliente de Sanity (`@sanity/client`) para realizar consultas GROQ a la base de datos de contenido. Los datos se cargan de forma asíncrona en los componentes principales mediante el hook `useEffect`, asegurando que el sitio sea dinámico y fácilmente actualizable desde el panel de administración de Sanity.

---

## 3. Estructura del Proyecto

```text
src/
├── assets/             # Recursos estáticos (imágenes, iconos, videos)
├── components/         # Componentes modulares de la interfaz
│   ├── Effects/        # Efectos visuales de alto nivel (LightRays, ShinyText)
│   ├── Hero/           # Sección principal con animaciones GSAP/Motion
│   ├── Programs/       # Listado de programas desde el CMS
│   └── ...             # Otros módulos (Team, Schedule, Contact, etc.)
├── data/               # Datos locales y constantes
├── sanity/             # Configuración del cliente Sanity y Queries GROQ
│   ├── client.js       # Instancia del cliente Sanity
│   └── queries.js      # Definición de consultas GROQ
├── App.js              # Punto de entrada principal y layout
└── index.js            # Renderizado inicial
```

---

## 4. Módulos y Características Principales

### 4.1. Interfaz Inmersiva (Hero Section)
Utiliza una combinación de **Framer Motion** para elementos flotantes (ritmo cardíaco, calorías) y **LightRays** (basado en OGL) para crear un fondo dinámico que reacciona al movimiento del mouse.

### 4.2. Gestión Dinámica de Contenidos
La mayoría de las secciones (Programas, Equipo, Horarios, Testimonios) están vinculadas a Sanity. Esto permite:
- Cambiar textos y descripciones sin tocar el código.
- Actualizar el grid de entrenadores y sus grados (cintas).
- Gestionar horarios de clases de forma visual desde el CMS.

### 4.3. Motor de Contacto
El componente `Contact` utiliza **EmailJS**, permitiendo el envío de correos directos a la administración sin necesidad de un servidor intermedio (SMTP), lo que reduce la latitud y simplifica el mantenimiento.

---

## 5. Guía de Desarrollo

### 5.1. Variables de Entorno
Es crítico configurar el archivo `.env` con las siguientes claves para el funcionamiento del sistema:

| Variable | Descripción |
| :--- | :--- |
| `REACT_APP_SANITY_PROJECT_ID` | Identificador del proyecto en Sanity.io |
| `REACT_APP_EMAILJS_SERVICE_ID` | ID del servicio de EmailJS |
| `REACT_APP_EMAILJS_PUBLIC_KEY` | Llave pública para autenticación de EmailJS |

### 5.2. Scripts Disponibles
- `npm start`: Inicia el servidor de desarrollo.
- `npm run build`: Genera el bundle de producción optimizado.
- `npm run lint`: Ejecuta el análisis estático del código con ESLint.

---

## 6. Recomendaciones Técnicas y Deuda Técnica

1.  **Optimización de Imágenes**: Actualmente se utilizan recursos estáticos. Se recomienda implementar la transformación de imágenes de Sanity (`urlFor`) de forma más extensiva para servir webp/avif dinámicamente según el dispositivo.
2.  **Estado Global**: Dado el crecimiento del proyecto, se podría considerar **Zustand** o **Redux** si se requiere compartir estado entre secciones distantes del árbol de componentes.
3.  **TypeScript**: Migrar el proyecto a TypeScript mejoraría la robustez de las integraciones con el CMS mediante interfaces de datos estrictas.

---
*Documentación generada por el equipo de Ingeniería de Software - 2026*
