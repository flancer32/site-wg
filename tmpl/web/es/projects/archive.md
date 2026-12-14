---
title: "Archivo de desarrollo — Alex Gusev"
description: "Utilidades, aplicaciones y experimentos técnicos anteriores de Alex Gusev."
---

[← Trabajo actual](/es/projects.html)

# Archivo de desarrollo

Productos, utilidades y experimentos anteriores. Las descripciones conservan su contexto histórico y no establecen su disponibilidad actual.

<span id="tg-wa-blog-post"></span>

## TG-WA Blog Post

Una aplicación de línea de comandos en Node.js que traduce la última publicación de un canal de Telegram en ruso y la publica en canales en inglés y español. Creada con Codex mediante ADSM.

[alexgusev\_lab\_ru](https://t.me/alexgusev_lab_ru) · [alexgusev\_lab\_en](https://t.me/alexgusev_lab_en) · [alexgusev\_lab\_es](https://t.me/alexgusev_lab_es) · [GitHub](https://github.com/flancer64/tg-wa-blog-post)

<details>

<summary>Más detalles</summary>

**Descripción:** Aplicación de consola (CLI) en Node.js creada en un solo día en colaboración con el agente Codex siguiendo la metodología ADSM (Agent-Driven Software Management). Tras el arranque, obtiene la última publicación de un canal de Telegram en ruso, la traduce al inglés y al español y publica automáticamente las traducciones en los canales correspondientes. El proyecto valida en la práctica la división del contexto cognitivo de ADSM en siete niveles estándar de documentación y gestión del desarrollo.

**Fecha de inicio:** febrero de 2026

**Niveles de ADSM en el proyecto:**

- **AGENTS** — reglas de interacción con agentes y requisitos de formalización del conocimiento
- **Constraints** — límites y prohibiciones estrictas que acotan el espacio de soluciones
- **Product** — propósito del sistema e invariantes del dominio
- **Architecture** — agregados, fronteras e interfaces externas
- **Composition** — modelo de ejecución: run-cycle, fases y puntos de finalización
- **Environment** — condiciones de ejecución y restricciones de infraestructura
- **Code** — contratos, DI, pruebas y manejo de errores

**Canales de Telegram:**

- [alexgusev\_lab\_ru](https://t.me/alexgusev_lab_ru)
- [alexgusev\_lab\_en](https://t.me/alexgusev_lab_en)
- [alexgusev\_lab\_es](https://t.me/alexgusev_lab_es)

**Repositorio:** [GitHub](https://github.com/flancer64/tg-wa-blog-post)

</details>

<span id="mindstream"></span>

## Mindstream

Una aplicación web experimental que explora la atención personal comparando publicaciones con el vector de intereses del usuario. Por defecto, los cálculos se realizan localmente en el navegador.

[mindstream.app.wiredgeese.com](https://mindstream.app.wiredgeese.com/) · [GitHub](https://github.com/flancer32/mindstream)

<details>

<summary>Más detalles</summary>

**Descripción:** Una aplicación web experimental para observar la atención personal mediante representaciones vectoriales y embeddings. La aplicación lee el RSS de Habr, genera anotaciones y resúmenes con LLMs y calcula marcadores de proximidad semántica entre las publicaciones y el vector personal de intereses del usuario. Por defecto, todos los cálculos se realizan localmente en el navegador. El proyecto fue creado en modo agent-driven (LLM + Codex) dentro de la metodología ADSM.

**Fecha de inicio:** febrero de 2026

**Características:**

- Vector personal de intereses formado directamente en el navegador del usuario
- Embeddings y cálculo de similitud semántica para publicaciones
- Modo local-first sin envío de datos al servidor por defecto
- Identidad anónima opcional (UUID) para duplicar señales de atención
- Arquitectura cliente-servidor basada en TeqFW y @teqfw/di
- Desarrollo en modo agent-driven con LLM y Codex

**Demo en vivo:** [mindstream.app.wiredgeese.com](https://mindstream.app.wiredgeese.com/)

**Repositorio:** [GitHub](https://github.com/flancer32/mindstream)

</details>

<span id="svyazist"></span>

## Svyazist

Una PWA autoalojada para videollamadas privadas familiares, con WebRTC y un servidor de señalización. Creada con Codex como experimento de programación conversacional y ADSM.

[call.wiredgeese.com](https://call.wiredgeese.com/) · [GitHub](https://github.com/flancer64/pwa-home-call)

<details>

<summary>Más detalles</summary>

**Descripción:** Pequeña PWA autoalojada para videollamadas privadas entre miembros de la familia. Funciona con JavaScript puro, usa WebRTC sin instalaciones externas, cuentas ni dependencias de servidor más allá del señalizador. Se creó junto con el agente Codex y la metodología ADSM, experimentando con programación conversacional y contexto cognitivo.

**Fecha de inicio:** noviembre de 2025

**Características:**

- Aplicación PWA orientada a smartphones y personas mayores
- JavaScript puro, arquitectura mínima, autosuficiencia
- WebRTC para conexión directa, llamadas privadas seguras
- UI y documentación en ruso
- Entorno cognitivo completo de desarrollo vía ADSM

**Demo en vivo:** [call.wiredgeese.com](https://call.wiredgeese.com/)

**Repositorio:** [GitHub](https://github.com/flancer64/pwa-home-call)

</details>

<span id="smtp-logger"></span>

## smtp-logger

Una utilidad en Node.js que registra correos salientes en una base de datos SQL mediante un manejador pipe de Postfix. Su diseño modular utiliza la inyección de dependencias de TeqFW.

[GitHub](https://github.com/flancer64/smtp-logger)

<details>

<summary>Más detalles</summary>

**Descripción:** Utilidad en Node.js para registrar correos salientes en una base de datos SQL (PostgreSQL, MySQL, SQLite). Se usa como manejador `pipe` en Postfix (`always\_bcc` o `aliases`) y registra mensajes MIME completos. Basada en la arquitectura DI de TeqFW, fácil de integrar y extender.

**Fecha de inicio:** abril de 2025

**Características:**

- Recepción de correos desde stdin, análisis completo de cabeceras y cuerpo
- Registro en BD mediante Knex.js (soporte para PostgreSQL, SQLite, MySQL)
- Arquitectura modular con @teqfw/di y configuración CLI
- Inicialización de esquema BD incluida, configuración mediante `.env`
- Útil para entornos de producción y staging — auditoría simple de correos

**Repositorio:** [GitHub](https://github.com/flancer64/smtp-logger)

</details>

<span id="nutrilog"></span>

## NutriLog

Una PWA personal para el seguimiento de nutrición y peso con un asistente GPT. Explora diarios de alimentación, cálculo de calorías y hábitos asistidos por IA mediante TeqFW.

[nutrilog.app.wiredgeese.com](https://nutrilog.app.wiredgeese.com/) · [GitHub](https://github.com/flancer32/pwa-svelters)

<details>

<summary>Más detalles</summary>

**Descripción:** Aplicación PWA personal para seguimiento de nutrición y peso, con integración estrecha de asistente GPT. NutriLog continúa las ideas de BWL pero reinterpretadas mediante interacción con LLM: la IA ayuda a llevar un diario, calcular calorías y formar hábitos conscientes. Basado en TeqFW, se desarrolla activamente como experimento de IA.

**Fecha de inicio:** enero de 2025

**Características:**

- Integración con chat GPT, diálogo personalizado
- Soporte para diario de nutrición, peso y objetivos
- Cálculo automático de calorías y macronutrientes
- Memoria externa e interfaz web alrededor de la IA

**Sitio:** [nutrilog.app.wiredgeese.com](https://nutrilog.app.wiredgeese.com/)

**Repositorio:** [GitHub](https://github.com/flancer32/pwa-svelters)

</details>

<span id="pwa-wallet"></span>

## PWA Wallet

Una aplicación web progresiva para organizar códigos QR y de barras en dispositivos móviles. Almacena los datos localmente y demuestra el uso sin conexión, el escaneo y el almacenamiento en el navegador.

[wallet.wiredgeese.com](https://wallet.wiredgeese.com/) · [GitHub](https://github.com/flancer64/pwa-wallet)

<details>

<summary>Más detalles</summary>

**Descripción:** Aplicación web progresiva para almacenar, mostrar y organizar códigos QR y de barras en dispositivos móviles. Todos los datos se guardan localmente en el navegador y están disponibles sin conexión. Demuestra capacidades modernas de PWA: instalación, funcionamiento offline, integración con APIs hardware y bases locales. Concebida como MVP, pero implementa una arquitectura completa con separación de lógica, rutas y almacenamiento.

**Fecha de inicio:** julio de 2024

**Características:**

- Escanear códigos mediante `Camera API` con `html5-qrcode`
- Mostrar códigos de barras con `bwip-js`
- Seguimiento geográfico del uso de tarjetas con `Geolocation API`
- Almacenamiento en `IndexedDB`, configuraciones en `localStorage`
- Funcionamiento offline completo gracias a `Service Worker` y `Cache API`
- Arquitectura de rutas: páginas separadas para añadir, ver, configurar y usar tarjetas
- Framework: Vue 3 + Quasar + @teqfw/di; sin bundlers, instalación vía npm

**Sitio:** [wallet.wiredgeese.com](https://wallet.wiredgeese.com/)

**Repositorio:** [GitHub](https://github.com/flancer64/pwa-wallet)

</details>

<span id="remote-console"></span>

## Remote Console

Una utilidad para monitorizar remotamente los logs de aplicaciones JavaScript. Los mensajes del navegador llegan en tiempo real a los desarrolladores conectados, lo que facilita el desarrollo y la depuración en dispositivos móviles.

[console.wiredgeese.com](https://console.wiredgeese.com/) · [GitHub](https://github.com/flancer64/spa-remote-console) · [Leer el caso técnico →](/es/library/web/20240224-01-remote-console.html) · [Leer el caso de diseño de monitorización de logs →](/es/projects/remote-console/20220318-01-log-monitoring.html)

<details>

<summary>Más detalles</summary>

**Descripción:** Utilidad para monitoreo remoto de logs de aplicaciones JavaScript en tiempo real. Los mensajes del navegador se envían al servidor mediante Beacon API y se retransmiten a los desarrolladores conectados mediante SSE (Server-Sent Events). Solución mínimamente invasiva, útil para desarrollo local y depuración en móviles.

**Fecha de inicio:** junio de 2023

**Características:**

- Envío de logs desde cliente mediante Beacon API o Fetch
- Transmisión en tiempo real al frontend mediante SSE
- Soporte para canales de logging nombrados
- Sin autenticación, con servidor de prueba público
- Despliegue mediante Node.js y npm sin dependencias externas

**Servidor público:** [console.wiredgeese.com](https://console.wiredgeese.com/)

**Repositorio:** [GitHub](https://github.com/flancer64/spa-remote-console)

[Leer el caso técnico →](/es/library/web/20240224-01-remote-console.html)

[Leer el caso de diseño de monitorización de logs →](/es/projects/remote-console/20220318-01-log-monitoring.html)

</details>

<span id="deepgram"></span>

## Deepgram: reconocimiento de voz en PWA

**Descripción:** Prototipo PWA de navegador que transmite audio del micrófono a Deepgram y convierte voz en directo en texto mediante WebSocket.

[Leer el caso técnico →](/es/projects/cases/20230310-01-deepgram-pwa.html)

<details>

<summary>Más detalles</summary>

**Técnicas principales:** MediaRecorder, transmisión mediante WebSocket, combinación de transcripciones intermedias y finales e integración PWA en el cliente.

[Leer el caso técnico →](/es/projects/cases/20230310-01-deepgram-pwa.html)

</details>

<span id="webauthn"></span>

## WebAuthn PublicKeyCredential

**Descripción:** Prueba de concepto JavaScript de autenticación sin contraseña con autenticadores de navegador y validación de clave pública en servidor.

[Leer el caso técnico →](/es/projects/cases/20230519-01-publickeycredential.html)

<details>

<summary>Más detalles</summary>

[Leer el caso técnico →](/es/projects/cases/20230519-01-publickeycredential.html)

</details>

<span id="browser-oauth2"></span>

## OAuth2 en el navegador

**Descripción:** Guía práctica para conectar una aplicación de navegador con un proveedor OAuth2 sin exponer secretos de cliente.

[Leer el caso técnico →](/es/projects/cases/20230123-01-browser-oauth2.html)

<details>

<summary>Más detalles</summary>

[Leer el caso técnico →](/es/projects/cases/20230123-01-browser-oauth2.html)

</details>

<span id="bwl"></span>

## BWL (Body Weight Logger)

Una PWA para registrar el peso, utilizada por un pequeño grupo de amigos y familiares. Aplicaba los principios de TeqFW a la interfaz, la lógica del servidor y las operaciones de base de datos.

[bwl.wiredgeese.com](https://bwl.wiredgeese.com/pub/#/) · [GitHub](https://github.com/flancer32/pwa_bwl)

<details>

<summary>Más detalles</summary>

**Descripción:** Aplicación PWA para registrar peso en grupos pequeños. Primera implementación de principios arquitectónicos de TeqFW en interfaz de usuario: inyección de dependencias, CLI, trabajo con BD. Utilizada por un círculo limitado de usuarios, principalmente amigos y familiares.

**Fecha de inicio:** 2021

**Características:**

- Basado en TeqFW: DI, estructura, lógica de servidor
- Adaptación móvil (mobile-first) y acceso offline
- Trabajo con BD local, autonomía de interfaz

**Sitio:** [bwl.wiredgeese.com](https://bwl.wiredgeese.com/pub/#/)

**Repositorio:** [GitHub](https://github.com/flancer32/pwa_bwl)

</details>

## Seguir explorando

[Trabajo actual →](/es/projects.html) · [Portafolio seleccionado →](/es/projects/portfolio.html) · [Libros →](/es/products/) · [Trabaja conmigo →](/es/work-with-me.html)
