// Datos de contacto compartidos por la sección Contacto y el footer.
export const whatsapp = {
  display: '+51 955 003 641',
  number: '51955003641',
  text: 'Hola Adriel, vi tu portafolio y me gustaría conversar sobre un proyecto.',
};

/** Enlace a WhatsApp con el mensaje inicial ya escrito. */
export const waHref = `https://wa.me/${whatsapp.number}?text=${encodeURIComponent(whatsapp.text)}`;

export const email = 'adriel.designstudio@gmail.com';

export const socials = {
  behance: { label: 'Behance', handle: 'behance.net/adrielalbino', href: 'https://www.behance.net/adrielalbino' },
  instagram: { label: 'Instagram', handle: '@adrieloficial02', href: 'https://www.instagram.com/adrieloficial02/' },
};
