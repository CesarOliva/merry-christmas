import type { OrnamentConfig } from '../types/experience';

export const ornaments: OrnamentConfig[] = [
    { id: 'o01', title: 'Gracias por estar', color: '#B83D43', content: { type: 'text', text: 'Gracias por todos los momentos compartidos y por hacer más cálidos los días sencillos.' } },
    { id: 'o02', title: 'Un recuerdo', color: '#D8AA52', content: { type: 'image', src: '/assets/images/fundidora.webp', alt: 'Un recuerdo especial', caption: 'Los pequeños momentos también se quedan para siempre.' } },
    { id: 'o03', title: 'Vamonos a seguir amandonos más', color: '#f3daa2', content: { type: 'music', source: 'spotify', url: 'https://open.spotify.com/track/6dgZY2VjqKr6gLCgvxWhRv', fallbackSrc: '/assets/audio/vamonos.mp3', coverSrc: '/assets/images/vamonos.webp', cardColor: '#6b4e13', title: 'Vamonos', artist: 'Milo j' } },
    { id: 'o04', title: 'Tu alegría', color: '#C77A38', content: { type: 'text', text: 'Gracias por contagiar tu alegría y recordarme que siempre hay algo bueno que celebrar.' } },
    { id: 'o05', title: 'Porque nada vale sin ti', color: '#9f0007', content: { type: 'music', source: 'spotify', url: 'https://open.spotify.com/track/2Yr4uOmBLMepYXQbhOVNTO', fallbackSrc: '/assets/audio/a-vos.mp3', coverSrc: '/assets/images/a-vos.webp', cardColor: '#9f0007', title: 'A VOS', artist: 'Milo j' } },
    { id: 'o06', title: 'Una aventura', color: '#D06A58', content: { type: 'image', src: '/assets/images/cascadas.webp', alt: 'Una aventura compartida' } },
    { id: 'o07', title: 'Tu generosidad', color: '#D8AA52', content: { type: 'text', text: 'Gracias por dar tanto de ti, incluso en esos detalles que quizá parecen pequeños.' } },
    { id: 'o08', title: 'Momentos tranquilos', color: '#E6E1D5', content: { type: 'text', text: 'También agradezco las pausas, las pláticas largas y la tranquilidad de compartir el tiempo.' } },
    { id: 'o09', title: 'Un abrazo', color: '#B83D43', content: { type: 'text', text: 'Gracias por tus abrazos y por hacer que cualquier lugar se sienta un poquito más como hogar.' } },
    { id: 'o10', title: 'Por inspirar', color: '#6F9D83', content: { type: 'text', text: 'Admiro tu forma de seguir adelante y me alegra poder aprender de ti.' } },
    { id: 'o11', title: 'Lo que viene', color: '#C77A38', content: { type: 'text', text: 'Gracias por todo lo vivido. Qué bonito será sumar nuevos recuerdos el próximo año.' } },
    { id: 'o12', title: 'Es que eres tu no quiero a nadie más', color: '#88c9db', content: { type: 'music', source: 'spotify', url: 'https://open.spotify.com/track/0HWyOfh3Q08UreN155KmRZ', fallbackSrc: '/assets/audio/nadie-mas.mp3', coverSrc: '/assets/images/nadie-mas.webp', cardColor: '#181870', title: 'NADIE MÁS', artist: 'Milo j' } },
];
