# Riesgos y Estrategias de Mitigación: Kiukikwon

Como parte de una gestión profesional de proyecto (Senior PM), se identifican los siguientes riesgos críticos que podrían impactar el cronograma o presupuesto definido en CDMX.

---

## 🚩 Matriz de Riesgos

| Riesgo | Probabilidad | Impacto | Estrategia de Mitigación |
| :--- | :---: | :---: | :--- |
| **Complejidad Técnica (WebGL/GSAP)** | Media | Alto | Realizar una Prueba de Concepto (PoC) en la primera semana del Sprint 1 para validar el efecto "Shatter". |
| **Retraso en entrega de Assets** | Alta | Medio | Establecer fechas límite de entrega de contenido (fotos, textos) antes del inicio de cada Épica. Usar placeholders si es necesario. |
| **Inestabilidad de API de Sanity** | Baja | Bajo | Implementar caching en el frontend y manejo de errores (fallback) para que el sitio siga funcional si el CMS falla momentáneamente. |
| **Falta de Definición de Horarios** | Media | Medio | Usar un esquema de datos flexible en Sanity que permita cambios estructurales sin afectar la lógica de filtrado del frontend. |
| **Sobrecosto por Freelance en CDMX** | Media | Medio | Asegurar contratos por entregables o sprints cerrados para evitar inflación por "man-hours" no estimadas. |

---

## 🛡️ Plan de Contingencia

### 1. Desbordamiento de Cronograma
Si al finalizar el Sprint 2 la velocidad es menor a 10 SP, se recomienda:
-   **Priorización (De-scoping):** Mover funcionalidades de baja prioridad (ej. Testimoniales o efectos secundarios) a una Fase 2.
-   **Aumento de Recursos:** Integrar un soporte frontend temporal enfocado únicamente en UI estática.

### 2. Problemas de Calidad (Bugs Críticos)
-   Implementar revisiones de código (Code Reviews) obligatorias entre los dos desarrolladores.
-   Automatizar pruebas de "smoke testing" para asegurar que los formularios de leads siempre funcionen.

---

## 📈 Recomendaciones del Project Manager

1.  **Demos Semanales:** Realizar demostraciones cada viernes para alinear expectativas visuales con el cliente.
2.  **Aprobación de UI:** Obtener aprobación formal del diseño de Figma antes de iniciar el desarrollo de cada sección.
3.  **Monitoreo de Burn-down:** Visualizar el avance de Story Points diariamente para detectar cuellos de botella antes de que afecten el Sprint Goal.
