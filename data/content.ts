// ╔════════════════════════════════════════════════════════════════════╗
// ║                    COLVION - CONTENIDO EDITABLE                    ║
// ║                                                                    ║
// ║  👉 ESTE ES EL ÚNICO ARCHIVO QUE NECESITAS EDITAR                 ║
// ║  👉 Cambia los textos entre comillas "así"                        ║
// ║  👉 Guarda el archivo y los cambios se ven automáticamente        ║
// ║                                                                    ║
// ╚════════════════════════════════════════════════════════════════════╝

// ============================================
// 🔧 CONFIGURACIÓN BÁSICA
// ============================================
// Cambia estos datos por los tuyos reales

export const CONFIG = {
  // Nombre de tu empresa
  nombre: "COLVION",
  
  // Tu número de WhatsApp (sin espacios ni guiones, con código de país)
  // Ejemplo: "34612345678"
  whatsapp: "34XXXXXXXXX", // ⚠️ CAMBIAR POR TU NÚMERO REAL
  
  // Mensaje que aparece cuando alguien te escribe por WhatsApp
  mensajeWhatsapp: "Hola, quiero saber si mi zona está disponible para COLVION.",
  
  // Tu email de contacto
  email: "contacto@colvion.com", // ⚠️ CAMBIAR POR TU EMAIL REAL
  
  // Tu teléfono (para mostrar en la web)
  telefono: "+34 XXX XXX XXX", // ⚠️ CAMBIAR POR TU TELÉFONO REAL
  
  // Tu dominio
  web: "https://colvion.com",
};

// Función que genera el link de WhatsApp (no tocar)
export const getWhatsAppUrl = () => {
  const mensaje = encodeURIComponent(CONFIG.mensajeWhatsapp);
  return `https://wa.me/${CONFIG.whatsapp}?text=${mensaje}`;
};


// ============================================
// 🏠 HEADER (Barra superior)
// ============================================

export const HEADER = {
  // Texto del botón en el header
  botonTexto: "Consultar disponibilidad",
};


// ============================================
// 🎯 HERO (Primera sección grande)
// ============================================

export const HERO = {
  // Texto pequeño encima del título
  etiqueta: "Para empresas de saneamiento técnico",
  
  // Título principal (parte 1)
  titulo: "Tienes un robot de 100.000€",
  
  // Título principal (parte 2 - en color azul)
  tituloDestacado: "haciendo desatascos de 80€",
  
  // Subtítulo debajo del título
  subtitulo: "Llenamos tu agenda con obras de rehabilitación de 3.000€ a 40.000€. Sin que tengas que buscar clientes.",
  
  // Las 3 insignias de confianza
  insignias: [
    "Solo 1 empresa por zona",
    "3 obras garantizadas en 21 días",
    "100% devolución si no cumplimos",
  ],
  
  // Botones
  botonPrincipal: "Quiero más obras técnicas",
  botonSecundario: "Ver cómo funciona",
};


// ============================================
// 😰 PROBLEMA (Segunda sección)
// ============================================

export const PROBLEMA = {
  etiqueta: "El problema",
  titulo: "Tu maquinaria vale más de lo que factura",
  subtitulo: "Conocemos la situación porque la vemos todos los días:",
  
  // Los 3 problemas (puedes cambiar iconos: 📹 🔧 📞 💰 ⚠️ etc.)
  problemas: [
    {
      icono: "📹",
      titulo: "La cámara CCTV que compraste para vender obras grandes",
      descripcion: "La usas para 'ver dónde está el atasco' y cobrar 150€.",
    },
    {
      icono: "🔧",
      titulo: "El equipo de manga lleva semanas en la nave",
      descripcion: "Pero la letra del leasing llega todos los meses.",
    },
    {
      icono: "📞",
      titulo: "Tu agenda está llena de urgencias de bajo ticket",
      descripcion: "Porque 'es lo que entra'. Y las obras grandes se las lleva otro.",
    },
  ],
  
  // Frase destacada al final
  fraseDestacada: "No es que no haya obras de rehabilitación. Es que se las está llevando tu competidor.",
};


// ============================================
// ✅ SOLUCIÓN (Tercera sección)
// ============================================

export const SOLUCION = {
  etiqueta: "La solución",
  titulo: "Llenamos tu agenda con intervenciones técnicas de verdad",
  
  // Los 3 servicios que ofreces
  servicios: [
    {
      icono: "🔧",
      titulo: "Rehabilitaciones sin zanja",
      descripcion: "Obras de manga, CIPP y rehabilitación estructural de redes.",
      precio: "3.000€ - 40.000€",
    },
    {
      icono: "💧",
      titulo: "Diagnósticos de fugas",
      descripcion: "Localizaciones técnicas que cierran en reparaciones de alto valor.",
      precio: "2.000€ - 15.000€",
    },
    {
      icono: "⚙️",
      titulo: "Fresados y mantenimientos",
      descripcion: "Contratos de mantenimiento de redes para comunidades.",
      precio: "1.000€ - 5.000€",
    },
  ],
  
  // Lo que te diferencia
  diferenciador: {
    titulo: "No enviamos 'leads' de gente preguntando precio",
    puntos: [
      "Enviamos avisos con foto del problema",
      "Información del síntoma y antigüedad de la red",
      "Confirmación de que quien llama es quien decide",
    ],
  },
  
  // Frase final de la sección
  resultado: "Tú llegas. Metes la cámara. Cierras la obra.",
};


// ============================================
// 🔄 PROCESO (Cómo funciona)
// ============================================

export const PROCESO = {
  etiqueta: "Cómo funciona",
  titulo: "El sistema RobotFlow™ en 3 pasos",
  
  // Los 3 pasos
  pasos: [
    {
      numero: "1",
      titulo: "Captamos la demanda",
      descripcion: "Identificamos propietarios y comunidades con problemas reales de saneamiento en tu zona. Filtramos curiosos y buscadores de precio.",
    },
    {
      numero: "2",
      titulo: "Cualificamos el aviso",
      descripcion: "Validamos que el aviso justifica una intervención técnica. Confirmamos tipo de inmueble, síntomas y capacidad de decisión.",
    },
    {
      numero: "3",
      titulo: "Tú cierras la obra",
      descripcion: "Recibes el aviso cualificado con toda la información. Llegas con la cámara, diagnosticas y cierras.",
    },
  ],
};


// ============================================
// 🛡️ GARANTÍA
// ============================================

export const GARANTIA = {
  icono: "🛡️",
  titulo: "Si no entregas 3 presupuestos en 21 días, te devolvemos el 100%",
  
  // Los 3 números grandes
  numeros: [
    { valor: "3", etiqueta: "Obras mínimas" },
    { valor: "21", etiqueta: "Días máximo" },
    { valor: "100%", etiqueta: "Devolución" },
  ],
  
  // Texto pequeño explicativo
  nota: "Una oportunidad = un aviso donde puedes presentar presupuesto de obra técnica (mínimo 3.000€ de ticket potencial).",
};


// ============================================
// 🏆 EXCLUSIVIDAD
// ============================================

export const EXCLUSIVIDAD = {
  etiqueta: "Exclusividad territorial",
  titulo: "Solo una empresa por zona",
  subtitulo: "No trabajamos con tu competidor. Si tu zona ya está ocupada, no puedes entrar.",
  
  // Los 3 puntos de exclusividad
  puntos: [
    {
      titulo: "Territorio exclusivo",
      descripcion: "Definimos juntos tu zona de actuación. Nadie más de COLVION opera ahí.",
    },
    {
      titulo: "Sin competencia interna",
      descripcion: "Los avisos de tu zona solo te llegan a ti. No los compartimos.",
    },
    {
      titulo: "Ventaja competitiva real",
      descripcion: "Mientras tú recibes obras cualificadas, tu competencia sigue esperando.",
    },
  ],
  
  // Frase de urgencia
  urgencia: "Consulta si tu zona está disponible antes de que la ocupe otro.",
};


// ============================================
// 📋 REQUISITOS
// ============================================

export const REQUISITOS = {
  etiqueta: "¿Es para ti?",
  titulo: "Trabajamos con empresas que cumplen estos requisitos",
  
  // Los 4 requisitos
  lista: [
    { icono: "📹", texto: "Tienes maquinaria de diagnóstico (CCTV, robot, geófonos)" },
    { icono: "💶", texto: "Facturas más de 300.000€/año" },
    { icono: "📈", texto: "Quieres crecer en obras técnicas, no en desatascos" },
    { icono: "👥", texto: "Puedes gestionar más volumen de obra" },
  ],
  
  // Para quién NO es
  noEsParaTi: {
    titulo: "NO es para ti si:",
    lista: [
      "Solo haces desatascos de urgencia sin maquinaria técnica",
      "No tienes capacidad para atender más obras",
      "Buscas leads baratos para llamar a puerta fría",
    ],
  },
};


// ============================================
// ❓ PREGUNTAS FRECUENTES
// ============================================

export const FAQ = {
  etiqueta: "Preguntas frecuentes",
  titulo: "Lo que nos preguntan antes de empezar",
  
  // Las preguntas y respuestas (puedes añadir o quitar)
  preguntas: [
    {
      pregunta: "¿Cuánto cuesta?",
      respuesta: "Trabajamos con un modelo de setup inicial + variable por obra. El precio exacto depende de tu zona y volumen. En el diagnóstico gratuito te damos números concretos.",
    },
    {
      pregunta: "¿Qué pasa si los avisos no son de calidad?",
      respuesta: "Garantizamos mínimo 3 oportunidades cualificadas en 21 días o devolvemos el 100%. Una oportunidad cualificada es un aviso donde puedes presentar presupuesto de obra técnica.",
    },
    {
      pregunta: "¿Cómo sé que mi zona está disponible?",
      respuesta: "En el diagnóstico gratuito verificamos disponibilidad. Si ya tenemos un cliente en tu zona, te lo decimos directamente.",
    },
    {
      pregunta: "¿Qué tipo de avisos voy a recibir?",
      respuesta: "Avisos de propietarios o comunidades con problemas que requieren intervención técnica: atascos recurrentes, raíces, humedades por filtración, rehabilitación de bajantes, etc.",
    },
    {
      pregunta: "¿Tengo que firmar permanencia?",
      respuesta: "No. Después del sprint inicial de 21 días, puedes continuar o no. Sin ataduras.",
    },
    {
      pregunta: "¿Cómo me llegan los avisos?",
      respuesta: "Por WhatsApp y email. Cada aviso incluye: datos de contacto, tipo de problema, fotos si las hay, y notas de la cualificación.",
    },
  ],
};


// ============================================
// 📢 CTA FINAL (Llamada a la acción)
// ============================================

export const CTA_FINAL = {
  titulo: "¿Cuántas obras de rehabilitación estás dejando escapar?",
  subtitulo: "Solicita un diagnóstico gratuito de tu zona. Te decimos cuántas oportunidades hay y si está disponible.",
  
  botonPrincipal: "Solicitar Diagnóstico Gratuito",
  botonSecundario: "Escribir por WhatsApp",
  
  // Texto pequeño debajo de los botones
  textoAdicional: "Sin compromiso · Respuesta en 24h · Solo 1 empresa por zona",
};


// ============================================
// 📄 FOOTER (Pie de página)
// ============================================

export const FOOTER = {
  // Links legales (puedes añadir o quitar)
  links: [
    { texto: "Aviso Legal", url: "/legal" },
    { texto: "Privacidad", url: "/privacidad" },
    { texto: "Cookies", url: "/cookies" },
  ],
};


// ============================================
// 🔍 SEO (Para Google - importante)
// ============================================

export const SEO = {
  // Título que aparece en la pestaña del navegador y en Google
  titulo: "COLVION | Captación de Obras Técnicas para Empresas de Saneamiento",
  
  // Descripción que aparece en Google (máximo 160 caracteres)
  descripcion: "Llenamos tu agenda con obras de rehabilitación de 3.000€ a 40.000€. Garantía: 3 oportunidades en 21 días o devolución del 100%. Solo una empresa por zona.",
  
  // Palabras clave para Google
  palabrasClave: [
    "captación obras saneamiento",
    "leads pocería",
    "rehabilitación sin zanja",
    "obras técnicas saneamiento",
  ],
};
