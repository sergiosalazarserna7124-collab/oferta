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
0. **Inicio** — «Tu problema hoy es este: Tienes leads. Lo que te falta es control.» Caritas (cansado, aburrido, perdido, frustrado) y notas con frases reales de prospectos.
1. **Tu día a día** — los 3 dolores, cada uno con su visual:
   1. No sabes en qué etapa está cada cliente (lista de leads llena de «¿?»).
   2. Que llenen la información o te den un reporte es una pelea (chat del equipo: «¿me mandan el reporte?», «ya casi, jefe»).
   3. No sabes si las campañas funcionan: marketing dice que ventas no contacta, ventas dice que los leads no sirven, y todo quedó en el WhatsApp de cada vendedor.
2. **El fondo** — «Un CRM solo sirve si el asesor lo llena. Si no, es un cementerio de datos»: todo sistema depende del asesor y si no lo llena se pierden los miles de dólares que pagaste. Lead Master lo hace automático.
3. **La solución** — las fuentes (Meta, campañas, WhatsApp, portales) entran a Lead Master y sale lo que hace solo.
4. **Registra todo** — ficha de un lead con chat, llamada, cita virtual y cita presencial registrados solos.
5. **Tus números** — tablero en tiempo real (llegaron, contestaron, no contestaron, no contactables, calificaban, no calificaban, citas, tareas, etiquetas) y tablas por campaña y por asesor: «quién tiene la razón, marketing o ventas».
6. **Lo hace solo** — la lista de lo que el asesor hacía después de cada llamada se tacha sola (nota, tarea, etapa, etiquetas, reporte); solo queda llamar. Al lado, el pipeline que se mueve solo.
7. **Recordatorios** — celular con avisos (te pidió que lo llamaras en 8 días → hoy; en un mes → ese día; faltan intentos → te avisa). Botón asesor / dueño (el dueño recibe los reportes). Cierra con «para el asesor el CRM es una carga; el trabajo manual lo hace el sistema».
8. **Mejores leads** — el ciclo con Meta: Lead Master le devuelve quién agendó y compró, y Meta busca más personas así.
9. **El resultado** — antes y después, testimonio y clientes.
10. **Testimonios** — videos de clientes. Hoy: Max Sánchez (Shark Realtors, Loom). Para agregar o cambiar uno, en `index.html` cada tarjeta `.o-testi-card` tiene `data-video="…"`: se pega el enlace tal cual (Loom, YouTube, Vimeo o Google Drive) y la página arma el reproductor. Con `data-video=""` la tarjeta no sale (así está la de **Luis**, esperando su enlace). Con un solo video se ve grande con la frase al lado; con dos, lado a lado.
11. **Qué incluye** — los entregables: (1) instalamos todo el sistema en 5 días (CRM, automatizaciones de seguimiento, portales inmobiliarios, Meta, reportería avanzada al WhatsApp) y (2) consultoría y capacitación: reunión 1 onboarding, 2 entrega y conexiones con el equipo comercial, 3 marketing y gerentes, 4 y 5 seguimiento en los 2 meses después del primer pago.
12. **Próximos pasos** — calendario de 15 días: instalación días 1 a 5, capacitación días 5 a 15 y **el día 5 se lanza** (primera capacitación de asesores y arranca). Debajo, paso a paso: hoy → día 1 → días 1 a 5 → día 5 → días 5 a 15 → meses 1 y 2 → mensualidad (este último paso cambia solo según lo que se muestre en el precio; no muestra cifras).
13. **Arrancamos** — precio (editable) y preguntas frecuentes.

### Precio (sección 13) y cómo lo cambia el closer
Por defecto se ven **las dos opciones lado a lado**:
- **Mes a mes:** normalmente 2.000 USD de entrada; **Solo en diciembre**: **197 USD/mes con 5 asesores**. El − / + calcula el mensual según los asesores.
- **Plan 6 meses:** **4.200 USD** de una vez, que incluyen instalación, las 5 reuniones y 6 meses; **desde el mes 7, 197 USD/mes**.
- Para las dos: +7 USD al mes por asesor adicional y gerentes ilimitados.

Cómo se edita:
- En la esquina de arriba a la derecha de las tarjetas hay un **lápiz casi invisible**. Abre el editor:
  - **Qué ve el cliente:** las dos opciones, solo mes a mes o solo el plan.
  - **Mes a mes:** etiqueta, mensualidad y valor tachado (0 = no sale la caja «Normalmente»; solo se ve cuando se muestra únicamente el mes a mes).
  - **Plan:** etiqueta (vacía = sin sello), pago inicial, meses incluidos y mensualidad después (desde el mes siguiente a los incluidos; **0 = sin mensualidad**).
  - **Para las dos:** asesores incluidos, costo por asesor adicional (0 = no sale ese chip) y moneda.
  - Abajo dice en una línea qué va a ver el cliente. **Guardar** cambia el precio y el editor desaparece: no queda ninguna marca de que se editó.
- Lo guardado queda **en ese navegador** (el del closer). Para mandarle al cliente un enlace con ese precio: **Copiar enlace con este precio** (va dentro del enlace, después de `#o=`). «Volver a los valores de siempre» + Guardar regresa a lo de arriba.
- Los valores por defecto están en `DEFAULTS` de `oferta.js` (cambiar ahí cuando cambie la oferta del mes).

### De dónde salen las frases
Las citas entre comillas son textuales de llamadas grabadas en Fathom con prospectos y clientes
(sep–nov 2026), sin nombres. Los chats, la ficha del lead, el tablero, las tablas y el celular son **ejemplos**.
Los clientes de la cinta son los mismos de la prueba social de leadmaster.com.co.

## Archivos
- `index.html` — la oferta
- `oferta.css` — estilos y animaciones propias de la oferta (encima de `styles.css`), incluido el paso a scroll vertical
- `oferta.js` — scroll, arrastre, menú, animaciones al entrar a cada sección, asesor/dueño y precio editable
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
