# Oferta Lead Master

Sitio estático. La oferta (`/`) es **una sola página que baja** (scroll vertical): rueda del mouse,
el dedo en el celular, **arrastrar con el mouse** (sube y baja como un tablero, con inercia), los
chips de arriba o las flechas ← → del teclado para saltar de sección al presentar.
`/ghl/` y `/raul/` siguen con el tablero horizontal de antes.

## Rutas
- `/` — oferta general de Lead Master, armada sobre los **dolores del cliente** (no sobre Go High Level).
- `/ghl/` — la oferta anterior, basada en los 3 pasos (Go High Level, control comercial, capacitación). No se indexa.
- `/raul/` — propuesta para Raúl: ¿un gerente por proyecto? (costo de gerentes vs. el sistema)

## La oferta (`/`), sección por sección
Desde el 8-dic-2026 (Sergio) ya no están la portada «Tienes leads. Lo que te falta es control», «Tu día a día»,
«Lo hace solo», «Cada día tu asesor sabe a quién llamar» (recordatorios) ni «Próximos pasos». Siguen en el
historial de git por si se quieren volver a poner. La página abre con «El fondo».

0. **El fondo** — «Un CRM solo sirve si el asesor lo llena. Si no, es un cementerio de datos»: todo sistema depende del asesor y si no lo llena se pierden los miles de dólares que pagaste. Lead Master lo hace automático.
1. **La solución** — las fuentes (Meta, campañas, WhatsApp, portales) entran a Lead Master y sale lo que hace solo.
2. **Registra todo** — ficha de un lead con chat, llamada, cita virtual y cita presencial registrados solos.
3. **Tus números** — tablero en tiempo real (llegaron, contestaron, no contestaron, no contactables, calificaban, no calificaban, citas, tareas, etiquetas) y tablas por campaña y por asesor: «quién tiene la razón, marketing o ventas».
4. **Demo en vivo** — el panel de verdad dentro de la página (ver abajo).
5. **Mejores leads** — el ciclo con Meta: Lead Master le devuelve quién agendó y compró, y Meta busca más personas así.
6. **El resultado** — antes y después, testimonio y clientes.
7. **Testimonios** — videos de clientes. Hoy: Max Sánchez (Shark Realtors, Loom). Para agregar o cambiar uno, en `index.html` cada tarjeta `.o-testi-card` tiene `data-video="…"`: se pega el enlace tal cual (Loom, YouTube, Vimeo o Google Drive) y la página arma el reproductor. Con `data-video=""` la tarjeta no sale (así está la de **Luis**, esperando su enlace). Con un solo video se ve grande con la frase al lado; con dos, lado a lado.
8. **Qué incluye** — los entregables: (1) instalamos todo el sistema en 5 días (CRM, automatizaciones de seguimiento, portales inmobiliarios, Meta, reportería avanzada al WhatsApp) y (2) consultoría y capacitación: reunión 1 onboarding, 2 entrega y conexiones con el equipo comercial, 3 marketing y gerentes, 4 y 5 seguimiento en los 2 meses después del primer pago.
9. **Arrancamos** — precio (editable) y preguntas frecuentes.

### Demo en vivo (sección 4)
Es `https://login.leadmaster.com.co/demo` en un iframe: entra sin contraseña a la cuenta «Inmobiliaria Demo»
del panel, con datos inventados, relativos a hoy, que se mueven solos durante el día (la siembra y el «pulso»
están en `tracker_v1`, `src/services/demo/`). No se carga al abrir la página: sale una foto del panel
(`demo-panel.webp`) con el botón **Entrar a la demo**, y al darle clic se abre ahí mismo. Arriba a la derecha y
debajo está el enlace para abrirla en otra pestaña.

- Dentro del iframe la cookie de la demo es «de terceros». Safari, Brave y Chrome en incógnito la bloquean; por
  eso `/demo` también pone una cookie particionada (`nuevo-tracker-fe-v1`, `src/app/demo/route.ts`). En un
  navegador muy viejo que no la acepte, el iframe se queda en el login: para eso está el enlace a otra pestaña.
- Ojo closers: si en ese navegador tienes abierta tu cuenta del panel, abrir la demo puede cerrar tu sesión
  (es la misma cookie). Después vuelves a entrar con tu código.
- `leadmaster.com.co/demo` (la página web) también lleva a la demo.
- Para cambiar la foto: captura del Panel ejecutivo de la demo a 1440×900, guardada como `demo-panel.webp`.

### Precio (sección 9) y cómo lo cambia el closer
Por defecto (diciembre 2026) se ve **solo el plan**:
- **Plan 3 meses:** ~~4.200 USD~~ (tachado, «Normalmente») → **3.600 USD** en un solo pago, que incluyen instalación, las 5 reuniones y 3 meses; **desde el mes 4, 197 USD/mes** con 5 asesores.
- +7 USD al mes por asesor adicional y gerentes ilimitados.
- El **mes a mes** (2.000 USD de entrada eliminados, **197 USD/mes**, con el − / + de asesores) sigue en el editor: se puede mostrar solo o al lado del plan.

Cómo se edita:
- En la esquina de arriba a la derecha de las tarjetas hay un **lápiz casi invisible**. Abre el editor:
  - **Qué ve el cliente:** las dos opciones, solo mes a mes o solo el plan.
  - **Mes a mes:** etiqueta, mensualidad y valor tachado (0 = no sale la caja «Normalmente»; solo se ve cuando se muestra únicamente el mes a mes).
  - **Plan:** etiqueta (vacía = sin sello), valor tachado (sale solo si es mayor que el pago inicial; 0 = no sale), pago inicial, meses incluidos y mensualidad después (desde el mes siguiente a los incluidos; **0 = sin mensualidad**).
  - **Para las dos:** asesores incluidos, costo por asesor adicional (0 = no sale ese chip) y moneda.
  - Abajo dice en una línea qué va a ver el cliente. **Guardar** cambia el precio y el editor desaparece: no queda ninguna marca de que se editó.
- Lo guardado queda **en ese navegador** (el del closer). Lo que se había guardado antes del precio de diciembre ya no se usa (cambió la llave a `lm-oferta-precio-v3`). Para mandarle al cliente un enlace con ese precio: **Copiar enlace con este precio** (va dentro del enlace, después de `#o=`). «Volver a los valores de siempre» + Guardar regresa a lo de arriba.
- Los valores por defecto están en `DEFAULTS` de `oferta.js` (cambiar ahí cuando cambie la oferta del mes).

### De dónde salen las frases
Las citas entre comillas son textuales de llamadas grabadas en Fathom con prospectos y clientes
(sep–nov 2026), sin nombres. Los chats, la ficha del lead, el tablero, las tablas y el celular son **ejemplos**.
Los clientes de la cinta son los mismos de la prueba social de leadmaster.com.co.

## Archivos
- `index.html` — la oferta
- `oferta.css` — estilos y animaciones propias de la oferta (encima de `styles.css`), incluido el paso a scroll vertical
- `oferta.js` — scroll, arrastre, menú, animaciones al entrar a cada sección, demo en vivo y precio editable
- `demo-panel.webp` — foto del panel de la demo, la que se ve antes de darle clic
- `styles.css` — diseño base compartido (crema, terracota, ámbar; modo claro y oscuro). Se usa en las tres páginas: no cambiar aquí lo que es solo de la oferta
- `app.js` — navegación horizontal (solo `/ghl/` y `/raul/`)
- `ghl/` — la oferta anterior (reutiliza `styles.css` y `app.js`)
- `raul/` — página, estilos y calculadora de la propuesta para Raúl (reutiliza `styles.css` y `app.js`)
- `render.yaml` — configuración para Render

## Ver en local
```
python3 -m http.server 8000
```
Luego abrir http://localhost:8000

## Publicar en Render (Static Site)
1. Subir esta carpeta a un repo de GitHub.
2. En Render: **New → Static Site** → conectar el repo.
3. Build Command: *(vacío)* · Publish Directory: `.`
4. Deploy.

Si conectas el repo con `render.yaml` incluido, Render toma esa configuración solo.
