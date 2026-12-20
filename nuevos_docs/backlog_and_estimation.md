# Product Backlog y Estimación de Complejidad: Kiukikwon

Este documento desglosa el alcance técnico del proyecto en Épicas y User Stories comprobables, asignando puntos de historia (Story Points) basados en la serie de Fibonacci (1, 2, 3, 5, 8, 13).

---

## 🏗️ Épicas del Proyecto

1.  **[EPIC.01] Infraestructura y Base de Datos (Estructura):** Configuración del CMS Headless y la arquitectura base del Frontend.
2.  **[EPIC.02] Identidad Visual y Experiencia Inmersiva:** Implementación de la línea gráfica y efectos visuales de alto impacto (GSAP/WebGL).
3.  **[EPIC.03] Gestión Dinámica de Contenido (Dojang Manager):** Módulos para administrar programas, instructores y sucursales.
4.  **[EPIC.04] Sistema de Horarios y Conversión:** Lógica de filtrado de clases y captura de leads.

---

## 📋 Product Backlog Detallado

| ID | User Story | Prioridad | Story Points | Justificación |
| :--- | :--- | :--- | :---: | :--- |
| **ST.01** | Configuración de Sanity (Schemas Base) | Alta | 3 | Tarea técnica de definición de tipos de datos. |
| **ST.02** | Implementación de Hero Section (Animado) | Alta | 5 | Requiere integración de contadores y GSAP. |
| **ST.03** | Módulo de Programas (Galería Dinámica) | Alta | 3 | Renderizado de datos desde el CMS. |
| **ST.04** | **Efecto ImageShatter (Reasons Section)** | Media | 8 | **Complejidad Alta:** Algoritmo de Delaunay y WebGL. |
| **ST.05** | Módulo de Equipo (Cinturones e Instructores) | Media | 3 | Gestión de assets y descripciones. |
| **ST.06** | **Sistema de Horarios Filtrable** | Alta | 8 | **Complejidad Alta:** Lógica relacional y UI reactiva. |
| **ST.07** | Localizador de Sucursales (Maps) | Media | 5 | Integración con APIs externas y geolocalización. |
| **ST.08** | Formulario de Contacto (Lead Generation) | Alta | 3 | Integración con EmailJS y validaciones. |
| **ST.09** | Testimoniales y Social Proof | Baja | 2 | Carrusel estándar con datos del CMS. |
| **ST.10** | SEO, OpenGraph y Web Vitals | Media | 3 | Optimización de carga y metadatos. |

**Total de Puntos de Historia (Release 1.0): 43 SP**

---

## 💡 Criterios de Estimación (Story Points)
-   **1-2:** Tareas triviales (textos, componentes simples).
-   **3:** Tareas estándar (Fetch de datos, UI común).
-   **5:** Tareas complejas (Integraciones externas, animaciones personalizadas).
-   **8:** Tareas de alta incertidumbre o lógica matemática compleja (Efectos experimentales, horarios relacionales).

---

## 📌 Supuestos Técnicos
-   Se asume que los activos gráficos (logos, fotos) son proporcionados por el cliente o generados vía IA para la versión inicial.
-   El despliegue se realizará sobre infraestructura Serverless (Vercel/Netlify).
-   No se incluye pasarela de pagos en este MVP (estimación para fase posterior).
