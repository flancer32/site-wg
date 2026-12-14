---
title: "Proyectos y experimentos | Alex Gusev"
description: "Prueba un sitio que modifiqué desde ChatGPT, consulta mis experimentos con los permisos de Telegram y revisa el software que desarrollo con agentes de IA."
---

# Qué hago con IA

Puedes probar el sitio de ejemplo en tu navegador. Cuando un experimento requiere acceso a una cuenta personal, te cuento qué pasó al probarlo con la mía.

## <a id="systems-title"></a>Software que ya funciona y experimentos en curso

### <a id="teqcms"></a>TeqCMS · El gestor de contenidos de mis webs y aplicaciones

Diseñé mi gestor de contenidos para que un agente pueda trabajar directamente con archivos Markdown. Compara [el texto de esta página](/es/projects.md) con lo que ves en el navegador.

Uso TeqCMS en [Wired Geese](https://wiredgeese.com/), [teqfw.com](https://teqfw.com/), [pde.network](https://pde.network/), [cms.teqfw.com](https://cms.teqfw.com/) y [Mindstream](https://mindstream.app.wiredgeese.com/). También lo utilizo para las interfaces web de los Offices y Desks de PDE.

En una demostración aparte probé cómo un propietario puede gestionar su web por chat. Le pedí a ChatGPT que añadiera una sección a mi [sitio de demostración en inglés](https://nf.cms.teqfw.com/). Cuando di el visto bueno, el agente hizo los cambios en el repositorio de GitHub y Northflank publicó el resultado. Como propietario del sitio, lo comprobé yo mismo.

[El cambio tras la charla en AI Lounge (en inglés)](https://nf.cms.teqfw.com/in-practice/ai-lounge) · [Mi entrada del 12 de diciembre](/es/blog/2026/20261212-01-ai-managed-website-northflank.html) · [Código fuente](https://github.com/flancer64/site-cms-promo-nf)

[Tu primer sitio web con actualizaciones por chat](/es/work-with-me.html)

### <a id="pde"></a>PDE · ¿Quién puede actuar en mi nombre?

Estoy probando una forma de que cada persona controle quién puede actuar en su nombre, a qué recursos puede acceder un agente y qué puede hacer con ellos. Cada titular puede revocar los permisos que controla. Eso no deshace los efectos de las acciones anteriores ni garantiza que se detengan las solicitudes ya enviadas.

Usé PDE v1 con Telegram y Porkbun. En mi prueba con Telegram y PDE v3 pude leer y enviar mensajes. En aquel momento aún no había probado en mi cuenta real las demás operaciones que modifican el estado del sistema.

[Estado de PDE y cómo participar](https://pde.network/) · [Mi informe sobre Telegram Desk](/es/blog/2026/20261118-01-telegram-desk-browser.html) · [Pregúntame cuánto costaría ponerlo en marcha](/es/contact.html?topic=pde)

#### <a id="desks-title"></a>PDE Desks

Cada Desk conecta un servicio y aplica las reglas de acceso. [Consulta cuáles están disponibles](https://pde.network/desks).

##### <a id="telegram-desk"></a>Telegram Desk

Probé a enviar un mensaje desde ChatGPT con mi propia cuenta.

##### <a id="shared-files-desk"></a>Shared Files Desk

En una versión anterior exploré cómo darles a los agentes acceso limitado a los archivos. No he comprobado el funcionamiento de este Desk en PDE v3.

### <a id="adsm"></a>ADSM · Cómo dirijo el trabajo

Dejo por escrito qué debe hacer el software y cómo voy a comprobarlo. Los agentes consultan esas notas cuando modifican el código. A este método lo llamo Agent-Driven Software Management.

[Cómo trabajo](/es/how-it-works.html) · [Lee el libro sobre ADSM en inglés](https://fly.wiredgeese.com/flancer/leanpub/adsm-en/)

### <a id="mindstream"></a>Mindstream · Un canal de información a mi medida

Con [Mindstream](https://mindstream.app.wiredgeese.com/) exploro cómo organizar la información que me llega según lo que me interesa.

### <a id="teqfw"></a>TeqFW · La base de mis aplicaciones

Uso [TeqFW](https://teqfw.com/) para crear aplicaciones modulares en JavaScript. Puedes consultar [el paquete de inyección de dependencias](https://github.com/teqfw/di) para ver cómo encajan los componentes.

## <a id="selected-title"></a>Trabajos anteriores

[Portafolio](/es/projects/portfolio.html) · [Archivo de desarrollo](/es/projects/archive.html) · [Bitácora](/es/blog/)

## <a id="next-title"></a>¿Te interesa algo parecido?

[Mira qué puedo hacer por ti](/es/work-with-me.html) o [cuéntame qué necesitas](/es/contact.html).
