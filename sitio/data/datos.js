/* =====================================================================
   DATOS DEL SITIO — Yvan Trujillo, Abogados, S.A.C.
   ---------------------------------------------------------------------
   Este es el único archivo que hace falta editar para cambiar textos,
   servicios, equipo, reseñas, sedes o datos de contacto. No hay que tocar el código.
   Guárdelo con codificación UTF-8 para que se vean bien las tildes.

   LO QUE FALTA COMPLETAR (hoy está vacío a propósito, no se inventó nada):
     1. contacto.whatsapp  → YA ESTÁ: 51959097116 (+51 959 097 116). Para cambiarlo, escriba el
                             número con código de país, sin + ni espacios.
     2. contacto.telefono, contacto.correo, contacto.horario (opcionales)
     3. data/sedes.js → dirección, distrito, horarios y teléfono de cada sede
     4. resenas: opiniones reales de clientes, con su autorización
   Lo que se deje vacío simplemente no se muestra en la página.
   ===================================================================== */

window.DATOS = {

  /* ---------- El estudio ---------- */
  estudio: {
    nombre: "Yvan Trujillo, Abogados, S.A.C.",
    nombreCorto: "Yvan Trujillo",
    sufijo: "Abogados",
    jefe: "Yvan Trujillo Robles",
    ciudad: "Lima",
    anio: 2026
  },

  /* ---------- Contacto ---------- */
  contacto: {
    whatsapp: "51959097116", // +51 959 097 116. Todos los botones de WhatsApp van a este número.
    telefono: "",            // opcional. Ej.: "+51 1 234 5678"
    correo: "",              // opcional
    horario: "",             // opcional. Ej.: "Lunes a viernes, 9:00 a 18:00"
    mensajeInicial: "Hola, quisiera consultar sobre un caso."
  },

  /* ---------- Sedes ----------
     Las dos sedes (dirección, distrito, horarios, teléfono, foto y coordenadas)
     están en su propio archivo: data/sedes.js */

  /* ---------- Servicios ----------
     Se muestran 4 por fila; con la tarjeta "¿No encuentra su caso aquí?" son 8.
     imagen    → foto de la tarjeta         carrusel → foto cuadrada de la portada
     icono     → símbolo del sprite de index.html
     posicion  → encuadre de la foto en la tarjeta */
  servicios: [
    {
      id: "penal",
      titulo: "Defensa penal",
      icono: "scale",
      resumen: "Lo defendemos en cada etapa de un proceso penal, desde la citación o la denuncia hasta las audiencias y el juicio.",
      detalle: "Asumimos su defensa desde la citación o la denuncia, durante la investigación fiscal, en las audiencias y en el juicio oral, incluidos los recursos que correspondan. Antes de cada paso le explicamos qué sigue.",
      imagen: "img/svc-penal.webp", ancho: 1100, alto: 619, anchoChica: 560, posicion: "50% 40%",
      carrusel: "img/car-penal.webp",
      alt: "Juez con un mazo sobre el Código Penal del Perú"
    },
    {
      id: "civil",
      titulo: "Derecho civil",
      icono: "doc",
      resumen: "Contratos, propiedad, deudas, sucesiones y responsabilidad civil.",
      detalle: "Le ayudamos con contratos, propiedad, deudas, herencias y reclamos por daños. Revisamos su caso y le explicamos las opciones que tiene para resolverlo.",
      imagen: "img/svc-civil.webp", ancho: 800, alto: 450, anchoChica: 440, posicion: "50% 50%",
      carrusel: "img/car-civil.webp",
      alt: "Libros de la Constitución y del Código Civil del Perú"
    },
    {
      id: "familia",
      titulo: "Derecho de familia",
      icono: "users",
      resumen: "Alimentos, tenencia, régimen de visitas, divorcio y otros asuntos de familia, con claridad y sensibilidad.",
      detalle: "Le orientamos en alimentos, tenencia, régimen de visitas, divorcio y otros asuntos de familia, cuidando que cada decisión se explique con claridad y respeto.",
      imagen: "img/svc-familia.webp", ancho: 800, alto: 600, anchoChica: 440, posicion: "15% 50%",
      carrusel: "img/car-familia.webp",
      alt: "Manos revisando documentos junto a una estatuilla de la justicia"
    },
    {
      id: "laboral",
      titulo: "Derecho laboral",
      icono: "briefcase",
      resumen: "Despidos, beneficios sociales, contratos de trabajo y reclamos entre trabajadores y empleadores.",
      detalle: "Atendemos despidos, pago de beneficios sociales, contratos de trabajo y otros reclamos, tanto de trabajadores como de empleadores.",
      imagen: "img/svc-laboral.webp", ancho: 800, alto: 659, anchoChica: 440, posicion: "50% 40%",
      carrusel: "img/car-laboral.webp",
      alt: "Persona revisando documentos en un escritorio junto a una estatuilla de la justicia"
    },
    {
      id: "corporativo",
      titulo: "Derecho corporativo",
      icono: "building",
      resumen: "Constitución de empresas, contratos comerciales y asesoría legal para negocios.",
      detalle: "Asesoramos en la constitución de empresas, la revisión de contratos comerciales y las decisiones legales del día a día de un negocio.",
      imagen: "img/svc-empresarial.webp", ancho: 800, alto: 599, anchoChica: 440, posicion: "50% 55%",
      carrusel: "img/car-corporativo.webp",
      alt: "Puerto con contenedores y grúas"
    },
    {
      id: "conciliacion",
      titulo: "Conciliación",
      icono: "link",
      resumen: "Buscamos acuerdos por la vía del diálogo, para resolver su conflicto con menos desgaste que un juicio.",
      detalle: "Buscamos que las partes lleguen a un acuerdo mediante el diálogo, con menos desgaste que un juicio. Evaluamos con usted si esta vía conviene a su caso.",
      imagen: "img/svc-conciliacion.webp", ancho: 800, alto: 450, anchoChica: 440, posicion: "50% 50%",
      carrusel: "img/car-conciliacion.webp",
      alt: "Apretón de manos sobre un documento firmado"
    },
    {
      id: "administrativo",
      titulo: "Derecho administrativo",
      icono: "clipboard",
      resumen: "Trámites, sanciones y recursos frente a entidades del Estado.",
      detalle: "Le ayudamos con trámites, sanciones y recursos frente a entidades del Estado.",
      imagen: "img/svc-administrativo.webp", ancho: 800, alto: 450, anchoChica: 440, posicion: "50% 50%",
      carrusel: "img/car-administrativo.webp",
      alt: "Abogado explicando un documento a un cliente"
    }
  ],

  /* Tarjeta número 8: para quien no ve su caso en la lista. Al tocarla, el
     formulario queda con la opción "No encuentro mi caso en la lista". */
  otroCaso: {
    titulo: "¿No encuentra su caso aquí?",
    texto: "Cuéntenos brevemente su situación y le indicamos cómo podemos ayudarle.",
    detalle: "Si su situación no encaja en ninguna de estas áreas, no hay problema: atendemos todas las ramas del derecho. Cuéntenos brevemente qué ocurrió y le indicamos cómo podemos ayudarle.",
    boton: "Contar mi caso"
  },

  /* ---------- Defensa penal: etapa por etapa ---------- */
  penal: {
    etapas: [
      { titulo: "Citación o denuncia", texto: "Revisamos qué se le atribuye y le explicamos qué sigue. Antes de que declare, hablamos con usted." },
      { titulo: "Investigación", texto: "Seguimos la investigación fiscal, reunimos pruebas a su favor y cuidamos que se respeten sus derechos." },
      { titulo: "Audiencias", texto: "Lo preparamos y lo acompañamos en cada audiencia, para que sepa qué esperar." },
      { titulo: "Juicio y recursos", texto: "Asumimos su defensa en el juicio oral y presentamos los recursos que correspondan." }
    ]
  },

  /* ---------- Equipo ----------
     tipo: "abogado" | "asistente"    principal: true → el jefe, siempre primero.
     La descripción aparece en la ventana que se abre al tocar a cada persona.
     Son descripciones generales por cargo: reemplácelas con los datos reales
     de cada persona (estudios, áreas, trayectoria) cuando los tenga confirmados. */
  equipo: [
    {
      id: "yvan-trujillo-robles",
      nombre: "Yvan Trujillo Robles",
      cargo: "Abogado principal",
      rol: "Director del estudio",
      tipo: "abogado",
      principal: true,
      fondoClaro: true,          // su foto tiene fondo blanco: la tarjeta se muestra clara
      foto: "img/equipo-yvan-trujillo-robles.webp",
      descripcion: "Dirige el estudio y define la estrategia de defensa de cada caso, con especial atención a los procesos penales."
    },
    {
      id: "victor-edgar-asencios-valencia",
      nombre: "Victor Edgar Asencios Valencia",
      cargo: "Abogado",
      rol: "",
      tipo: "abogado",
      principal: false,
      foto: "img/equipo-victor-edgar-asencios-valencia.webp",
      descripcion: "Participa en la defensa y el seguimiento de los casos, cuidando que cada cliente esté al tanto de cómo avanza su proceso."
    },
    {
      id: "victor-zuloeta-bossio",
      nombre: "Victor Zuloeta Bossio",
      cargo: "Abogado",
      rol: "",
      tipo: "abogado",
      principal: false,
      foto: "img/equipo-victor-zuloeta-bossio.webp",
      descripcion: "Acompaña a los clientes en la atención de sus casos y apoya la defensa en cada etapa del proceso."
    },
    {
      id: "ariana-ayme-rumin-cuipal",
      nombre: "Ariana Ayme Rumin Cuipal",
      cargo: "Asistente legal",
      rol: "",
      tipo: "asistente",
      principal: false,
      foto: "img/equipo-ariana-ayme-rumin-cuipal.webp",
      descripcion: "Apoya a los abogados en la organización de los expedientes y en el seguimiento de plazos y documentos."
    },
    {
      id: "ivonne-paredes-boredo",
      nombre: "Ivonne Paredes Boredo",
      cargo: "Asistente legal",
      rol: "",
      tipo: "asistente",
      principal: false,
      foto: "img/equipo-ivonne-paredes-boredo.webp",
      descripcion: "Acompaña a los clientes en su primer contacto con el estudio y coordina la información de cada caso con los abogados."
    },
    {
      id: "jose-mino-mestanza",
      nombre: "Jose Mino Mestanza",
      cargo: "Asistente legal",
      rol: "",
      tipo: "asistente",
      principal: false,
      foto: "img/equipo-jose-mino-mestanza.webp",
      descripcion: "Colabora en la preparación de escritos, la revisión de documentos y las gestiones del día a día del estudio."
    },
    {
      id: "beckys-nadia-saromo-lloclla",
      nombre: "Beckys Nadia Saromo Lloclla",
      cargo: "Asistente legal",
      rol: "",
      tipo: "asistente",
      principal: false,
      foto: "img/equipo-beckys-nadia-saromo-lloclla.webp",
      descripcion: "Da seguimiento a los trámites de cada caso y ayuda a mantener a los clientes informados de los avances."
    }
  ],

  /* ---------- Reseñas ----------
     Estas 9 son DE EJEMPLO (nombres y opiniones inventados), para que usted vea cómo queda
     el carrusel. En la página llevan la etiqueta "Reseña de ejemplo" (ejemplo: true).
     Cada una lleva una foto distinta (img/res-1.webp … res-9.webp). Esas fotos son de un abogado
     frente a instituciones: NO son fotos de los clientes que escriben.
     ANTES DE PUBLICAR el sitio, reemplácelas por opiniones REALES, con autorización de quien
     las escribió (y, si se muestra la foto de un cliente, con su permiso). Mostrar opiniones
     inventadas como si fueran de clientes engaña a quien visita la página y puede traer
     problemas con INDECOPI y con las normas de publicidad de los abogados.
     Formato de una reseña real (sin la línea "ejemplo"):
       { nombre: "Nombre y apellido o iniciales", caso: "Derecho laboral", estrellas: 5, texto: "Texto…",
         foto: "img/mi-foto.webp", fotoAlt: "Descripción de la foto" }
     La foto es opcional. Si la lista queda vacía, la sección Reseñas y sus enlaces se ocultan solos. */
  resenas: [
    { ejemplo: true, estrellas: 5, nombre: "Carmen R.", caso: "Defensa penal",
      texto: "Cuando citaron a mi hijo estaba desesperada. Me escucharon con calma y me explicaron cada paso con palabras sencillas.",
      foto: "img/res-1.webp", fotoAlt: "Hombre de traje frente a la sede del Ministerio Público" },
    { ejemplo: true, estrellas: 5, nombre: "Jorge P.", caso: "Derecho civil",
      texto: "Profesionales, serios y muy amables. Me explicaron mis opciones sin apuro y con total transparencia.",
      foto: "img/res-2.webp", fotoAlt: "Hombre de camisa blanca sentado en un escritorio, con una biblioteca detrás" },
    { ejemplo: true, estrellas: 5, nombre: "Luis M.", caso: "Defensa penal",
      texto: "Desde la primera reunión supe qué esperar. Siempre estuvieron atentos y me mantuvieron informado de todo.",
      foto: "img/res-3.webp", fotoAlt: "Hombre de traje en una oficina de la Policía Nacional" },
    { ejemplo: true, estrellas: 5, nombre: "Rosa T.", caso: "Defensa penal",
      texto: "Respondían mis mensajes rápido y me acompañaron en cada audiencia. Excelente trato y mucha humanidad.",
      foto: "img/res-4.webp", fotoAlt: "Hombre de traje frente a un módulo penal" },
    { ejemplo: true, estrellas: 5, nombre: "Miguel A.", caso: "Defensa penal",
      texto: "Atención ordenada y puntual. Explican todo con claridad y se nota el compromiso con cada cliente.",
      foto: "img/res-5.webp", fotoAlt: "Hombre de traje frente a una sede fiscal del Ministerio Público" },
    { ejemplo: true, estrellas: 5, nombre: "Patricia V.", caso: "Derecho de familia",
      texto: "Me escucharon sin apuro y me ayudaron a decidir con tranquilidad. Un equipo muy humano y comprometido.",
      foto: "img/res-6.webp", fotoAlt: "Hombre de camisa celeste frente al Poder Judicial, de noche" },
    { ejemplo: true, estrellas: 5, nombre: "Daniela S.", caso: "Derecho laboral",
      texto: "Resolvieron mis dudas con claridad y me mantuvieron informada de cómo avanzaba mi caso. Muy agradecida.",
      foto: "img/res-7.webp", fotoAlt: "Hombre de traje azul en una sala con las banderas del Perú y del Poder Judicial" },
    { ejemplo: true, estrellas: 5, nombre: "Andrés C.", caso: "Defensa penal",
      texto: "Me orientaron paso a paso en un momento muy difícil para mi familia. Gracias por la paciencia y la dedicación.",
      foto: "img/res-8.webp", fotoAlt: "Hombre de traje azul frente a la puerta de un establecimiento penitenciario" },
    { ejemplo: true, estrellas: 5, nombre: "Elena G.", caso: "Defensa penal",
      texto: "Muy profesionales y cercanos. Siempre disponibles para resolver mis dudas por WhatsApp, a cualquier consulta.",
      foto: "img/res-9.webp", fotoAlt: "Hombre de traje frente al Establecimiento Penitenciario de Lurigancho" }
  ]
};
