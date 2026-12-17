/* =====================================================================
   SEDES — Yvan Trujillo, Abogados, S.A.C.
   ---------------------------------------------------------------------
   Aquí están los datos de cada local. Es lo único que hay que editar para
   cambiar dirección, horarios, teléfono, foto o ubicación en el mapa.
   Al elegir una sede, la página muestra sobre el mapa una tarjeta con su foto,
   dirección, horarios y teléfono.
   Guárdelo con codificación UTF-8 para que se vean bien las tildes.

   Campos de cada sede:
     nombre          Nombre corto que se ve en la tarjeta.
     nombreCompleto  Nombre completo del local (lo que usted escribió).
     direccion       Calle y número. Ej.: "Av. Los Olivos 123"
     distrito        Ej.: "Los Olivos"
     horarios        Ej.: "Lunes a viernes, 9:00 a 18:00"
     telefono        Ej.: "+51 959 097 116"  (si se llena, aparece el botón "Llamar")
     imagen          Foto del local. Las fotos van en la carpeta  sitio/img/sedes/
                     Ej.: "img/sedes/sede-principal.webp"
     imagenPosicion  Qué parte de la foto se ve en la tarjeta. Ej.: "50% 60%"
                     (primer número: izquierda–derecha, segundo: arriba–abajo)
     coordenadas     latitud y longitud. Con ellas el botón "Cómo llegar" abre la
                     ruta en Google Maps y "Ver mapa" muestra el punto exacto.

   LO QUE FALTA COMPLETAR (hoy está vacío a propósito; no se inventó nada):
     direccion, distrito, horarios y telefono de cada sede.
   Lo que se deje vacío simplemente no se muestra en la página.
   ===================================================================== */

window.SEDES = [
  {
    id: "principal",
    nombre: "Local principal",
    nombreCompleto: "Local Estudio Jurídico Yvan Robles Trujillo — Principal",
    direccion: "",                 // ← COMPLETAR
    distrito: "",                  // ← COMPLETAR
    horarios: "",                  // ← COMPLETAR
    telefono: "",                  // ← COMPLETAR
    imagen: "img/sedes/sede-principal.webp",
    imagenAlt: "Fachada del local principal del estudio",
    imagenPosicion: "50% 65%",
    coordenadas: { latitud: -11.988673592790585, longitud: -77.05894270947199 }
  },
  {
    id: "segundo-local",
    nombre: "Segundo local",
    nombreCompleto: "Local Estudio Jurídico Yvan Robles Trujillo — Segundo local",
    direccion: "",                 // ← COMPLETAR
    distrito: "",                  // ← COMPLETAR
    horarios: "",                  // ← COMPLETAR
    telefono: "",                  // ← COMPLETAR
    imagen: "img/sedes/segundo-local.webp",
    imagenAlt: "Fachada del segundo local del estudio",
    imagenPosicion: "50% 78%",
    coordenadas: { latitud: -11.976611968279927, longitud: -77.06827909755657 }
  }
];
