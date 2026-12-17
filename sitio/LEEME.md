# Sitio web — Yvan Trujillo, Abogados, S.A.C.

## Cómo verlo
Haga doble clic en `index.html`. Se abre en el navegador. No necesita instalar nada.

## Qué completar (todo en `data/datos.js`)
Abra `data/datos.js` con el Bloc de notas (o con VS Code) y complete:

1. **`contacto.whatsapp`**: ya está puesto (`51959097116`, o sea +51 959 097 116). Todos los botones de WhatsApp van a ese número. Para cambiarlo, escriba el número con código de país, sin `+` ni espacios.
2. `contacto.telefono`, `contacto.correo`, `contacto.horario`: opcionales. Lo que quede vacío no se muestra.
3. **Sedes: están en su propio archivo, `data/sedes.js`.** Allí complete, para cada local: dirección, distrito, horarios y teléfono. Las coordenadas ya están puestas: con ellas se dibuja el mapa (Leaflet + OpenStreetMap, gratis y sin clave) y funciona el botón "Cómo llegar". Al elegir una sede en la lista (o tocar su marcador en el mapa), el mapa se centra en ella y aparece sobre el mapa una tarjeta con su foto, dirección, horario, teléfono y el botón "Cómo llegar". Lo que deje vacío no se muestra. Para agregar otra sede, copie un bloque de `sedes.js` y cambie sus datos. La foto de cada local va en la carpeta `img/sedes/`. El mapa necesita internet para mostrar las calles. Las calles vienen de los servidores gratuitos de OpenStreetMap (no hay que registrarse ni pagar); si uno falla se usa el otro, y si ninguno responde se muestra un aviso con enlaces a Google Maps.
4. `equipo`: la descripción de cada persona. Es la que aparece en la ventana al tocar su foto (ahora son textos generales por cargo).
5. `servicios`: títulos, resúmenes y fotos de cada área. Se muestran 4 por fila, más la tarjeta "¿No encuentra su caso aquí?".
6. `resenas`: hoy hay 9 reseñas **de ejemplo**, cada una con su foto (`foto` y `fotoAlt`) (llevan la etiqueta "Reseña de ejemplo"). **Antes de publicar, bórrelas y ponga opiniones reales** de clientes, con su autorización. Publicar opiniones inventadas como si fueran reales engaña a quien visita la página y puede traer problemas con INDECOPI.
7. Al tocar un servicio se abre una ventana con su descripción ampliada (`detalle`) y botón de WhatsApp.

Guarde el archivo y actualice la página (F5). No hace falta tocar nada más.

## Cómo publicarlo
Suba toda la carpeta `sitio` a cualquier hosting de páginas estáticas (por ejemplo Netlify, Vercel, GitHub Pages o el hosting de su dominio). El archivo principal es `index.html`.
Antes de publicar, en `index.html` cambie `img/compartir.jpg` (etiqueta `og:image`) por la dirección completa de esa imagen, para que se vea bien al compartir el enlace.

## El formulario
No guarda ni envía datos a ningún servidor. Cuando la persona pulsa "Enviar por WhatsApp", se abre WhatsApp con su mensaje ya escrito y ella solo pulsa Enviar.
