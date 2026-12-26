import yolanda from '@assets/pictures/testimonials/yolanda.webp';
import doramas from '@assets/pictures/testimonials/doramas.webp';
import nazia from '@assets/pictures/testimonials/nazia.webp';

export interface Testimonial {
  image: {
    src: string;
    alt: string;
  };
  quote: string;
  personName: string;
}

// Shown in this order on the home and volunteer pages.
export const slides: Testimonial[] = [
  {
    image: { src: nazia, alt: '' },
    quote:
      'Si tú también amas a los animales y quieres colaborar de alguna forma, te animo a unirte. Es de las decisiones más bonitas que he tomado.',
    personName: 'Nazia'
  },
  {
    image: { src: doramas, alt: '' },
    quote:
      'El cariño y los cuidados que les brindamos a nuestros callejeros tiene una maravillosa recompensa: su gratitud y su amor incondicional',
    personName: 'Doramas'
  },
  {
    image: { src: yolanda, alt: '' },
    quote:
      'Porque dar es recibir. Y porque recibimos más de lo que damos. No son sólo gatos, son parte de la familia de Gatos sin Hogar.',
    personName: 'Yolanda'
  },
];
