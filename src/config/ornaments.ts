import type { OrnamentConfig } from '../types/experience';

export const ornaments: OrnamentConfig[] = [
    { id: 'o01', title: 'Gracias por estar', color: '#B83D43', content: { type: 'text', text: 'Gracias por todos los momentos bonitos que hemos vivido. Espero seguir viviendo más contigo.' } },
    { id: 'o02', title: 'Una sonrisa', color: '#D8AA52', content: { type: 'image', src: '/assets/images/fundidora.webp', alt: 'Una sonrisa', caption: 'La sonrisa' es mía, el motivo eres tu.' } },
    { id: 'o03', title: 'Vamonos a seguir amandonos más', color: '#f3daa2', content: { type: 'music', source: 'spotify', url: 'https://open.spotify.com/track/6dgZY2VjqKr6gLCgvxWhRv', fallbackSrc: '/assets/audio/vamonos.mp3', coverSrc: '/assets/images/vamonos.webp', cardColor: '#6b4e13', title: 'Vamonos', artist: 'Victor Mendívil' } },
    { id: 'o04', title: 'Mi fortuna es conocerte', color: '#C77A38', content: { type: 'text', text: 'Dios bendiga el día en el que nos conocimos. Lo más bonito de mi año.' } },
    { id: 'o05', title: 'Porque nada vale sin ti', color: '#9f0007', content: { type: 'music', source: 'spotify', url: 'https://open.spotify.com/track/2Yr4uOmBLMepYXQbhOVNTO', fallbackSrc: '/assets/audio/a-vos.mp3', coverSrc: '/assets/images/a-vos.webp', cardColor: '#9f0007', title: 'A VOS', artist: 'Milo j' } },
    { id: 'o06', title: 'Nuestro inicio', color: '#D06A58', content: { type: 'image', src: '/assets/images/cascadas.webp', alt: 'Nuestro inicio', caption: 'Cada historia tiene su inicio, el nuestro fue este momento, y deseo que nunca termine'  } },
    { id: 'o07', title: 'La mujer más hermosa', color: '#D8AA52', content: { type: 'text', text: 'Cada día me maravillo por lo hermosa que eres. Cada día me enamoras más. Eres la mujer más hermosa que mis ojos han podido ver. Tengo la fortuna de tenerte a mi lado. Te amo.' } },
    { id: 'o08', title: 'Gracias por permitirme ser', color: '#E6E1D5', content: { type: 'text', text: 'Muchas gracias por permitirme ser tal cual soy. Me siento seguro contigo, y todo es por lo mucho que me has demostrado. Gracias por aceptarme con todo y mis defectos.'} },
    { id: 'o09', title: 'Estás presente en la distancia', color: '#B83D43', content: { type: 'text', text: 'Cada uno de tus abrazos, de tus besos y de tus caricias se quedan tatuadas en mi piel. Lléname por completo de ti.' } },
    { id: 'o10', title: 'Be real', color: '#6F9D83', content: { type: 'image', src: '/assets/images/be-real.webp', alt: 'Be real', caption: 'Por que mi semblante cambió desde que te conocí, y de nota tanto viendo mis be real.' } },
    { id: 'o11', title: 'Lo que viene', color: '#C77A38', content: { type: 'text', text: 'Gracias por todo lo vivido. Qué bonito será sumar nuevos recuerdos el próximo año, quizá el siguiente año lo pasaremos juntos en este día tan bonito.' } },
    { id: 'o12', title: 'Es que eres tu no quiero a nadie más', color: '#88c9db', content: { type: 'music', source: 'spotify', url: 'https://open.spotify.com/track/0HWyOfh3Q08UreN155KmRZ', fallbackSrc: '/assets/audio/nadie-mas.mp3', coverSrc: '/assets/images/nadie-mas.webp', cardColor: '#181870', title: 'NADIE MÁS', artist: 'NSQK' } },
];
