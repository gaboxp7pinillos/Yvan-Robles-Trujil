# Product

<!-- impeccable:product-schema 1 -->

> Nota de origen: no hubo entrevista de `init`. Todo lo de abajo sale del pedido escrito del usuario (prompts 1 en `prompt.md`) y de los archivos de la carpeta. Lo que es inferencia lleva la marca **(supuesto)**.

## Platform

web

## Stack

Sitio estático HTML, CSS y JavaScript sin dependencias ni paso de compilación, en la carpeta `sitio/`. Los datos (servicios, equipo, sedes, contacto) viven en `sitio/data/datos.js`. Se puede alojar en cualquier hosting estático. **(supuesto: el usuario no pidió un stack concreto)**

## Users

Personas y familias de Lima que necesitan un abogado, muchas veces en un momento de angustia: una citación, una denuncia, una detención de un familiar, un conflicto que no saben cómo resolver. Entran desde el celular, a cualquier hora, y quieren saber en pocos segundos si pueden confiar en el estudio y cómo contactarlo. **(supuesto, a partir de "piensa como el cliente")**

Audiencia secundaria: empresas y personas con asuntos civiles, familiares, laborales o administrativos. **(supuesto)**

## Product Purpose

Que quien visite el sitio entienda quién es el estudio, qué casos lleva, quién lo atiende, y le sea muy fácil escribir por WhatsApp o contar su caso. Éxito: un mensaje de WhatsApp o un formulario enviado.

## Positioning

Estudio de abogados con dos sedes en Lima que lleva todas las ramas del derecho y pone al frente la **defensa penal**; también hace conciliación. Dirigido por Yvan Trujillo Robles.

## Operating Context

Servicio profesional regulado: la publicidad de abogados no debe prometer resultados ni usar superlativos. El primer contacto es por WhatsApp. No hay pasarela de pago ni agenda en línea. No hay servidor propio: el formulario no envía datos a ninguna parte; abre WhatsApp con el mensaje ya redactado.

## Capabilities and Constraints

- Nombre oficial: **Yvan Trujillo, Abogados, S.A.C.** (Yvan con Y y sin tilde).
- Jefe y abogado principal: Yvan Trujillo Robles.
- Equipo (de las fotos de `Equipo/`): tres abogados (Yvan Trujillo Robles, Victor Edgar Asencios Valencia, Victor Zuloeta Bossio) y cuatro asistentes legales (Ariana Ayme Rumin Cuipal, Ivonne Paredes Boredo, Jose Mino Mestanza, Beckys Nadia Saromo Lloclla).
- Dos sedes en Lima. WhatsApp: **+51 959 097 116** (campo `contacto.whatsapp` en `datos.js`). **Sin direcciones de las sedes, teléfono ni correo confirmados** (el usuario configurará la ubicación por otro medio).
- Sin años de experiencia, cifras, casos, reseñas ni títulos confirmados: no inventarlos.
- Estilo pedido: moderno y elegante, sin esquinas cuadradas ni terminadas en punta, con muchas animaciones fluidas, carruseles en celular, responsive.

## Brand Commitments

- Colores: dorado y negro del logo y de las fotos del equipo. Dorado del logo ≈ #B49054.
- El logo (`logo/`) dice "Trujillo Robles — Estudio Jurídico"; el nombre oficial es otro. En el sitio se usa solo el emblema y el nombre oficial en texto.
- Valores ya redactados para el estudio: integridad, compromiso, cercanía, confidencialidad, excelencia profesional, responsabilidad.

## Evidence on Hand

- `logo/` (logo con fondo blanco), `Equipo/` (6 retratos 1080×1440 con fondo negro y emblema), `imagenes/` (13 imágenes numeradas, 11 de Pexels y 2 de iStock en baja resolución).
- Ausente y que no se debe fabricar: reseñas, casos ganados, estadísticas, direcciones, teléfonos.

## Product Principles

1. Quien llega con miedo debe sentirse escuchado antes que vendido: primero claridad y calma, después la acción.
2. El contacto está siempre a un toque: WhatsApp visible en cada pantalla.
3. La defensa penal va al frente, sin ocultar que el estudio atiende todas las ramas.
4. Nada se afirma sin respaldo: sin superlativos, sin promesas de resultado, sin cifras inventadas.
5. La confidencialidad se nota en el tono y en cómo se maneja lo que el cliente cuenta.

## Accessibility & Inclusion

Contraste mínimo 4,5:1 en texto; objetivos táctiles de al menos 44 px; navegación por teclado con foco visible; `prefers-reduced-motion` respetado; lectura cómoda en celulares de gama media y conexiones lentas.
