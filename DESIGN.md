# Design

<!-- Documento escrito a mano al cierre de la primera versión (2026-12-17). Resume las decisiones visuales de `sitio/css/estilos.css`. Si cambian, actualizar aquí. -->

## Mundo visual
Estudio jurídico de Lima con marca **negra y dorada**. La persona que llega suele estar angustiada y mira desde el celular: el sitio debe transmitir calma, solidez y cercanía, y dejar el contacto siempre a un toque. Bloques redondeados que flotan sobre negro; la lectura se hace en bloques marfil y los momentos de peso (portada, defensa penal, equipo) en bloques oscuros.

## Color
| Rol | Valor | Uso |
|---|---|---|
| Negro de página | `#0F0D0C` | fondo entre bloques y pie |
| Tinta | `#161312` / `#1C181C` | bloques oscuros; el segundo coincide con el fondo de las fotos del equipo |
| Dorado del logo | `#B49054` | acento principal, botones, números |
| Dorado claro | `#E4CD99` / `#D4B47A` | texto de acento sobre oscuro, degradado de botones |
| Dorado oscuro | `#775C29` | texto de acento sobre marfil (contraste ≥ 4,5:1) |
| Marfil | `#FCFAF5` / `#F6F1E7` | bloques de lectura |
Estrategia: restringida (neutros cálidos + un acento dorado). Sombras neutras, sin brillos de color.

## Tipografía
- Título principal (H1): **Bodoni Moda** 500, serif de alto contraste; hasta 4,7 rem. Cambiable con `--ff-hero`.
- Demás títulos: **Marcellus** (serif de inscripción romana, afín a las mayúsculas del logo). `h2` hasta 3,4 rem.
- Texto: **Figtree** (sans humanista, variable 300–900), cuerpo 17 px / 1,65.
- Los números de las etapas y las cifras van en Figtree: los de Marcellus se leen como letras.

## Forma
- Radios: 16 / 24 / 32 / 44 px y píldora. Nada con 0 de radio.
- Botones: píldora. Barra de navegación: ancho completo con esquinas inferiores redondeadas. Campos: 20–24 px. Imágenes y tarjetas: 32 px. Bloques: 44 px (34 en tableta, 30 en celular).
- Iconos de trazo 1,7 px con extremos y uniones redondeados.
- Sin superposición de cajas con esquinas, para no formar ángulos agudos.

## Movimiento
Curvas: `cubic-bezier(.23,1,.32,1)` (salida fuerte) para entradas y respuesta; `cubic-bezier(.77,0,.175,1)` para líneas que se dibujan; `cubic-bezier(.32,.72,0,1)` para el menú y la hoja emergente. Duraciones cortas (0,6–0,75 s en entradas).
- Portada: título palabra por palabra (45 ms), luego texto, botones y cifras; el carrusel se abre con un recorte. Luz dorada que sigue al puntero (solo con mouse). Cifras (2 y 7) que suben desde 0.
- Carrusel de portada: una imagen a la vez con el nombre del derecho; se arrastra 1:1 con mouse o dedo, sigue con la velocidad del gesto, da la vuelta infinita y avanza solo cada 4,8 s (se pausa con el mouse encima, al tocar o fuera de pantalla).
- Secciones: aparición escalonada (55 ms) al llegar a la pantalla; las líneas de la defensa penal se dibujan; el "2" de Sedes sube desde 0.
- Menú del celular: el botón cambia de "Menú" a "Cerrar" (etiqueta que se intercambia, rayas que forman una X, fondo dorado); se abre un panel pequeño bajo el botón (escala desde la esquina del botón, 0,42 s, curva de cajón) con 6 rectángulos redondeados que entran uno a uno (36 ms entre cada uno); al cerrar todo sale a la vez en 0,18 s.
- Sedes: al elegir una sede, la tarjeta aparece sobre el mapa (0,38 s, opacidad y 12 px de subida) y el mapa vuela hasta ella (0,9 s; sin animación con `prefers-reduced-motion`); el marcador activo se agranda, se vuelve dorado y emite un anillo.
- Barra: la píldora dorada se desliza hasta la sección actual; al pasar el cursor, el enlace se aclara y crece 7 %.
- Ventana del celular: una sola subida de 0,48 s (`cubic-bezier(.215,.61,.355,1)`), sin movimiento secundario del contenido; al cerrar baja en 0,3 s.
- Equipo: carrusel con posición continua (arrastre 1:1, proyección de velocidad al soltar, interrumpible); ventana emergente que sube y se escalona (foto, etiqueta, nombre, texto); en celular, hoja que se cierra deslizando.
- Botones se hunden al pulsar (.97) y tienen brillo al pasar; tarjetas suben 6 px y la foto se acerca; botón principal con atracción magnética.
- `prefers-reduced-motion`: todo aparece de una vez, sin movimiento.

## Componentes clave
Barra de ancho completo (esquinas inferiores redondeadas) con menú de pantalla completa en celular · Portada con título, carrusel de imágenes y cifras animadas · Cinta dorada de servicios · Tarjetas de servicio sobre foto, 4 por fila, más la tarjeta "No encuentra su caso" · Línea de tiempo de la defensa penal con tarjeta de urgencia · Carrusel centrado del equipo con ventana emergente · Reseñas (invitación mientras no haya reales) · Sedes: "2" animado, lista simple de sedes y mapa (Leaflet + OpenStreetMap) que se centra en la sede elegida, con una tarjeta oscura de bordes redondeados sobre el mapa (foto, dirección, horario, teléfono, "Cómo llegar"), marcadores y botones redondos · Formulario "Su consulta" → WhatsApp · Botón flotante de WhatsApp.
