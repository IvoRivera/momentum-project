# 📄 Product Requirements Document (PRD): Momentum App

**Estado:** Listo para Desarrollo

**Versión:** 1.2 (Refinada Final)

**Prioridad:** MVP

---

# 1. Resumen Ejecutivo

Momentum es una herramienta de productividad "mobile-first" diseñada para cerebros con TDAH. Su objetivo es eliminar la parálisis por análisis permitiendo iniciar una tarea en menos de 3 segundos y sostener el enfoque mediante presencia social (body doubling) y comparación opcional de momentum, sin interrumpir el flujo.

---

# 2. Objetivos y Métricas de Éxito

## Objetivos

- Reducir la fricción inicial de inicio de tarea a < 3 segundos
- Permitir sesiones de trabajo sostenidas sin interrupciones forzadas
- Validar la presencia social como motor principal de activación
- Validar la comparación opcional como motor de engagement

## KPIs (Métricas Clave)

- **Activación:** % de usuarios que inician una sesión en < 1 minuto
- **Engagement:** duración promedio de sesión (> 5 min)
- **Retención:** % de usuarios que regresan en 7 días
- **Interacción social:** % de usuarios que usan “unirse”
- **Conversión:** % de usuarios que ven paywall tras 7 días o 10 sesiones

---

# 3. Requisitos Funcionales (MVP)

## 3.1 Núcleo de Enfoque (Core Focus)

**FR1: Botón de Inicio Instantáneo**

Un único botón central inicia una sesión de 5 minutos sin configuración previa.

**FR2: Momentum Timer**

Temporizador ascendente continuo que no se detiene ni interrumpe al alcanzar el tiempo base.

**FR3: Micro-feedback de Progreso**

Cambios visuales sutiles cada 5–10 minutos (animación, color, progreso) sin interrumpir el flujo.

**FR4: Botón “Lo Logré” (Opcional)**

Permite cerrar conscientemente la sesión y reforzar el ciclo de logro.

---

## 3.2 Capa Social y Presencia

**FR5: Presencia en Vivo (Default)**

Indicador visible de cuántas personas están enfocadas actualmente.

**FR6: Sesiones Simuladas**

Usuarios simulados con nombres neutrales y comportamiento orgánico para evitar estados vacíos.

**FR7: Comparación de Momentum (Opt-in)**

Permite unirse a otra sesión activa y visualizar tiempos en paralelo sin etiquetas de competencia explícita.

---

## 3.3 Experiencia Desktop (Web)

**FR8: Título Dinámico de Sesión**

El título del navegador muestra el tiempo activo de sesión (ej: “12 min – Momentum”).

**FR9 (Opcional MVP+): Indicador Visual Persistente**

Posible implementación de favicon dinámico o indicador visual mínimo para reforzar visibilidad.

---

# 4. Experiencia de Usuario (UX) y Diseño

## Principios

- **Cero fricción:** sin login obligatorio para iniciar
- **Acompañar antes que exigir:** primero presencia, luego acción
- **No interrupción:** nunca cortar el flujo del usuario
- **Feedback inmediato:** cada acción tiene respuesta visual
- **Decisiones mínimas:** evitar sobrecarga cognitiva

## Consideraciones

- **Modo oscuro por defecto**
- **UI centrada y limpia (mobile + desktop)**
- **Lenguaje no competitivo (ej: “seguir el ritmo”, no “ganar”)**

---

# 5. Stack Tecnológico

## Frontend

- React Native + Expo
- Expo Router
- Soporte: Android + Web

## Backend

- Supabase
    - Realtime (presencia y sesiones)
    - PostgreSQL (registro simple de sesiones)

## Infraestructura

- Web: Vercel
- Android: APK / Play Store

---

# 6. Roadmap de Desarrollo

## Semana 1 — MVP usable

- Botón Start
- Timer continuo
- UI básica
- Presencia en vivo
- Sesiones simuladas
- Unirse a sesión

---

## Semana 2 — Validación

- Deploy Web
- Distribución inicial
- Observación de comportamiento
- Ajustes UX

---

## Semana 3 — Crecimiento y monetización

- Historial simple
- Sistema de invitaciones
- Activación de paywall

---

# 7. Monetización

## Modelo

Freemium con trial extendido

## Disparador

- Después de 7 días de uso
- o después de 10 sesiones

## Premium incluye

- Salas privadas
- Invitar amigos directamente
- Historial de sesiones
- Estadísticas simples

---

# 8. Riesgos y Mitigaciones

**Ansiedad por competencia**

→ comparación opcional y sin lenguaje punitivo

**Baja concurrencia inicial**

→ sesiones simuladas

**Abandono en desktop (tab olvidada)**

→ título dinámico de sesión

**Pérdida de confianza en bots**

→ comportamiento orgánico y nombres neutros

---

# 9. Principios del Producto

- Simplicidad extrema
- Inicio en menos de 3 segundos
- No interrumpir el flujo
- Acompañar antes que presionar
- Competencia opcional, no obligatoria

---

# 10. Definición de Éxito

- El usuario inicia sin pensar
- Permanece más tiempo del esperado
- Vuelve sin ser empujado
- Utiliza la capa social de forma natural

---

# 11. Regla Final

> Si el usuario tiene que pensar demasiado antes de empezar, el producto está mal diseñado
>