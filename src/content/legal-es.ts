import type { LegalCopy } from "./legal-types";

export const legalEs: LegalCopy = {
  eyebrow: "ESTHER CHO JOURNAL",
  nav: { privacy: "Política de privacidad", terms: "Condiciones de uso", "data-deletion": "Cómo solicitar la eliminación de datos" },
  privacy: {
    title: "Política de privacidad",
    description: "Cómo se tratan los datos en el sitio web de Esther Cho y al conectar Instagram.",
    effective: "En vigor desde el 14 de diciembre de 2026",
    updated: "Última actualización: 14 de diciembre de 2026",
    intro: ["Esther Cho Journal es un espacio del sitio web oficial de la autora Esther Cho, administrado en su nombre por Emma Kwon. En él se presentan sus escritos, libros y publicaciones públicas en redes sociales. Esta política explica cómo se trata la información en el sitio y en la conexión opcional con una cuenta de Instagram."],
    sections: [
      { heading: "1. Información que tratamos", paragraphs: [
        "Para mostrar las páginas públicas, el sitio web y su proveedor de alojamiento, Cloudflare, pueden tratar datos técnicos habituales, como direcciones IP, información del navegador y registros de solicitudes. Si la persona titular de la cuenta profesional de Instagram @unniestable autoriza expresamente la conexión, la integración puede tratar el identificador de la cuenta, el nombre de usuario, los contenidos públicos autorizados y los datos de las publicaciones (por ejemplo, enlaces a imágenes y vídeos, textos, fechas y enlaces permanentes), un token de acceso y la fecha de conexión.",
        "No solicitamos ni almacenamos contraseñas de Instagram ni códigos de verificación. Aunque la configuración de Meta pueda mostrar un permiso relacionado con los mensajes, la integración actual de Journal no consulta, muestra, envía ni guarda mensajes privados de Instagram."
      ]},
      { heading: "2. Finalidad y uso", paragraphs: [
        "Utilizamos los datos de la cuenta para comprobar que la cuenta autorizada sea @unniestable y, cuando la función esté habilitada, obtener sus publicaciones públicas para mostrarlas en Journal. Esta integración no se utiliza para publicar contenido, gestionar anuncios, eliminar publicaciones de Instagram ni enviar mensajes. Las personas que visitan el sitio no pueden acceder a las credenciales de Instagram. No vendemos datos personales.",
        "Conectar la cuenta no garantiza, por sí solo, la sincronización automática de las publicaciones de Instagram ni la disponibilidad de una galería de imágenes que se pueda deslizar dentro del sitio. Estas funciones dependen de su desarrollo y de los permisos de la plataforma."
      ]},
      { heading: "3. Almacenamiento, proveedores y seguridad", paragraphs: [
        "El sitio funciona en Cloudflare Pages. Si se completa la conexión con Instagram, el token de acceso y la información relacionada con la cuenta se cifran antes de guardarse en un espacio privado de Cloudflare KV; la clave secreta de la aplicación se conserva únicamente en el servidor. Cloudflare puede tratar datos técnicos del alojamiento conforme a sus políticas, mientras que Meta e Instagram gestionan la autorización y los datos de las cuentas según las suyas. No facilitamos el token a los visitantes."
      ]},
      { heading: "4. Conservación y eliminación", paragraphs: [
        "Conservamos la información de conexión mientras sea necesaria para la integración autorizada, salvo que la persona titular retire antes su autorización o solicite la eliminación. Puede revocar el acceso de la aplicación desde la configuración de Meta o Instagram. Para pedir que eliminemos los registros de conexión y los datos relacionados que estén bajo nuestro control, escriba a emmaestro123@gmail.com. Verificaremos la solicitud y eliminaremos los datos correspondientes, con sujeción a las obligaciones legales aplicables. Consulte también Cómo solicitar la eliminación de datos."
      ]},
      { heading: "5. Enlaces externos y actualizaciones", paragraphs: [
        "Los enlaces a Instagram, YouTube y Amazon llevan a servicios gestionados por terceros, con sus propias condiciones y políticas de privacidad. Podremos actualizar este aviso si cambian el sitio o sus funciones de integración e indicaremos aquí la fecha de modificación."
      ]},
      { heading: "6. Contacto", paragraphs: [
        "Emma Kwon administra el sitio y la integración con Instagram en nombre de Esther Cho. Correo de contacto: emmaestro123@gmail.com."
      ]}
    ]
  },
  terms: {
    title: "Condiciones de uso",
    description: "Condiciones de uso del sitio web oficial de Esther Cho y su Journal.",
    effective: "En vigor desde el 14 de diciembre de 2026",
    intro: ["Este sitio presenta las obras y actividades creativas públicas de la autora Esther Cho. Emma Kwon administra el sitio web y la integración de Journal en nombre de la autora."],
    sections: [
      { heading: "Contenido del sitio", paragraphs: [
        "Los textos, imágenes y diseños originales se ofrecen para su lectura y consulta personal. Los derechos de autor siguen perteneciendo a sus respectivos creadores y titulares. No está permitida la reproducción ni la redistribución comercial de contenido protegido sin autorización de quien posea los derechos."
      ]},
      { heading: "Conexiones con redes sociales", paragraphs: [
        "Los enlaces a contenidos públicos de Instagram y YouTube conducen a servicios de terceros. Vincular una cuenta profesional de Instagram es opcional y requiere la autorización de su titular, que puede revocarla en la configuración de Meta o Instagram. Visitar Journal o autorizar la conexión no otorga, por sí mismo, permiso al sitio para publicar ni editar contenido en Instagram."
      ]},
      { heading: "Compra de libros y servicios externos", paragraphs: [
        "Las compras realizadas en Amazon u otras tiendas se rigen por las condiciones y políticas de cada vendedor. Este sitio de la autora no procesa esos pagos ni controla los precios, la disponibilidad, los envíos o los reembolsos de las tiendas."
      ]},
      { heading: "Cambios y contacto", paragraphs: [
        "Estas condiciones pueden modificarse si cambian las funciones del sitio. Para cualquier consulta, escriba a emmaestro123@gmail.com. Puede encontrar más información en la Política de privacidad y en Cómo solicitar la eliminación de datos."
      ]}
    ]
  },
  "data-deletion": {
    title: "Cómo solicitar la eliminación de datos",
    description: "Cómo revocar la conexión con Instagram y pedir que eliminemos los datos guardados por Journal.",
    intro: [
      "Si autorizó la conexión de la cuenta profesional de Instagram @unniestable con Esther Cho Journal, puede revocar el acceso en cualquier momento desde la configuración de Meta o Instagram, en «Aplicaciones y sitios web» o en las integraciones empresariales, cuando esas opciones estén disponibles.",
      "Para solicitar la eliminación de tokens de acceso, identificadores de cuenta y demás datos de conexión almacenados en este sitio, envíe un mensaje a emmaestro123@gmail.com con el asunto «Esther Cho Journal data deletion». Indique el nombre de usuario de Instagram, pero no envíe contraseñas, códigos de verificación ni tokens de acceso. Comprobaremos la titularidad de la cuenta y eliminaremos los datos bajo nuestro control, sin perjuicio de las obligaciones legales aplicables.",
      "Eliminar los datos guardados en este sitio no elimina la cuenta de Instagram ni sus publicaciones. Para borrar publicaciones, utilice las herramientas de la propia plataforma."
    ],
    sections: []
  }
};
