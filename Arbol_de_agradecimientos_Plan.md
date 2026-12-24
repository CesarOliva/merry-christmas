# Árbol de agradecimientos
## Documento de planeación técnica · MVP

### 1. Visión y alcance
Crear una experiencia navideña personal, accesible mediante un enlace, en la que el destinatario explore un pino tridimensional y descubra doce agradecimientos en forma de textos, imágenes o canciones. La referencia conceptual es [Abeto](https://abeto.app/), cuya propuesta pública consiste en recibir regalos con mensajes en un árbol. Se toma como inspiración conceptual, no como especificación visual ni como requisito de replicar su sistema de usuarios o apertura por fecha.

El MVP será una aplicación estática, sin backend, cuentas, editor ni persistencia. Los regalos inferiores serán decorativos, con contratos preparados para futuras interacciones. El contenido será configurable en TypeScript; recargar reiniciará el progreso. No habrá restricciones de fecha.

### 2. Experiencia y dirección visual
- Pino low poly de geometría facetada, construido mediante capas de conos o mallas cónicas de distintos radios, tronco y estrella superior.
- Fondo crema (#FFF8ED), verde pino (#245A43), rojo (#B83D43), dorado (#D8AA52); suelo claro, sombras suaves y luz cálida.
- Esferas de distintos colores con pulso luminoso suave e independiente. Mantienen su color al apagarse; solo desaparece su emisión.
- Regalos bajo el pino, con cajas y cintas geométricas; no muestran cursor interactivo ni abren contenido en el MVP.
- Cámara inicial en perspectiva, árbol centrado y completamente visible; rotación horizontal de 360° automática lenta y manual mediante arrastre o gesto táctil.
- Interfaz HTML superpuesta: título, instrucciones breves, contador de progreso, control de música y acceso alternativo a las esferas.
- En móvil, modal adaptable y controles táctiles; evitar desplazamiento accidental de página durante el arrastre dentro del lienzo.

### 3. Flujo de usuario
1. Cargar escena y configuración; mostrar indicador de carga y luego árbol con 12 esferas pendientes.
2. Explorar mediante rotación automática o arrastre. La rotación automática se pausa durante la interacción y se reanuda tras un breve periodo de inactividad.
3. Seleccionar una esfera visible mediante clic o toque; distinguir toque de arrastre mediante umbral de movimiento.
4. Pausar rotación, acercar cámara a la esfera y abrir modal al finalizar la transición. Marcarla como abierta únicamente cuando el modal se presenta correctamente.
5. Consultar texto, imagen o canción. La esfera deja de pulsar, pero puede volver a abrirse sin aumentar el contador.
6. Cerrar modal, detener audio de contenido, restaurar cámara y reanudar rotación tras la transición.
7. Al cerrar la última esfera pendiente, mostrar una animación de celebración y mensaje final una sola vez por sesión. Permitir cerrar la celebración y seguir explorando.
8. Recargar: volver a 0/12, sin selección ni celebración previa.

### 4. Stack y decisiones técnicas
| Tecnología | Responsabilidad |
|---|---|
| React + Vite + TypeScript | Aplicación SPA y configuración tipada |
| Three.js + React Three Fiber | Escena y renderizado WebGL |
| @react-three/drei | OrbitControls y utilidades 3D |
| Tailwind CSS | Estilos de interfaz responsive |
| Motion | Transiciones HTML y celebración |
| Zustand | Estado de sesión en memoria, sin middleware persist |
| Vitest | Pruebas unitarias de distribución y estados |
| Vercel | Despliegue estático |

Se recomienda usar OrbitControls para orbitar la cámara alrededor de un árbol fijo, en lugar de rotar simultáneamente árbol y cámara. El resultado visual cumple los 360° y simplifica selección y acercamiento. No utilizar un segundo controlador que compita con OrbitControls.

### 5. Arquitectura
```text
src/
  app/App.tsx
  components/
    scene/ChristmasScene.tsx
    scene/ChristmasTree.tsx
    scene/Ornament.tsx
    scene/Gift.tsx
    scene/Lighting.tsx
    scene/Snow.tsx
    scene/CameraController.tsx
    ui/OrnamentModal.tsx
    ui/ContentRenderer.tsx
    ui/ProgressIndicator.tsx
    ui/OrnamentList.tsx
    ui/AudioControls.tsx
    ui/FinalCelebration.tsx
  config/tree.ts
  config/ornaments.ts
  config/gifts.ts
  config/experience.ts
  types/experience.ts
  stores/experienceStore.ts
  hooks/useAudioController.ts
  utils/generateOrnamentPositions.ts
  utils/validateConfig.ts
  tests/
public/assets/images/
public/assets/audio/
```
Separar datos, lógica de sesión, escena 3D e interfaz. La escena emite eventos de selección; el store coordina transiciones; los modales consumen contenido por ID. No guardar objetos Three.js en el store: usar refs locales para cámara y mallas.

### 6. Contratos TypeScript
```ts
export type Vec3 = [number, number, number];
export type Content =
  | { type: 'text'; text: string }
  | { type: 'image'; src: string; alt: string; caption?: string }
  | { type: 'music'; source: 'local'; src: string; title: string; artist?: string }
  | { type: 'music'; source: 'spotify' | 'youtube'; url: string; title: string; artist?: string };

export interface OrnamentConfig {
  id: string;
  title: string;
  color: string;
  radius?: number;
  position?: Vec3; // coordenadas locales; override procedural
  content: Content;
}
export interface GiftConfig {
  id: string;
  position: Vec3;
  size: Vec3;
  color: string;
  ribbonColor: string;
  rotationY?: number;
  interaction?: { enabled: false } | { enabled: true; content: Content };
}
export interface ExperienceConfig {
  recipient: string;
  title: string;
  finalMessage: string;
  seed: number;
  ornaments: OrnamentConfig[];
  gifts: GiftConfig[];
  ambientAudio?: { src: string; volume: number };
}
```
Ejemplo de configuración:
```ts
export const ornaments: OrnamentConfig[] = [
  { id: 'o01', title: 'Gracias por estar', color: '#B83D43',
    content: { type: 'text', text: 'Gracias por todos los momentos compartidos.' } },
  { id: 'o02', title: 'Un recuerdo', color: '#D8AA52',
    content: { type: 'image', src: '/assets/images/recuerdo.webp', alt: 'Recuerdo compartido' } },
  { id: 'o03', title: 'Una canción', color: '#E6E1D5',
    content: { type: 'music', source: 'local', src: '/assets/audio/cancion.mp3', title: 'Canción especial' } },
];
```
Completar con nueve entradas adicionales antes de publicar. Los contenidos son ejemplos, no datos personales reales. Validar IDs únicos, posiciones finitas, tamaños positivos, URLs HTTPS de proveedores permitidos y rutas de assets. El número total se deriva del arreglo, nunca de una constante 12.

### 7. Generación procedural de esferas
Usar tres niveles de altura con cuatro esferas por nivel para el árbol inicial. Definir un perfil de radios coherente con la geometría visible de cada capa. Para cada nivel, distribuir ángulos uniformemente, aplicar un desfase entre niveles y una pequeña variación determinista mediante semilla.

```text
x = (radioSuperficie + radioEsfera * 0.65) * cos(angulo)
y = alturaNivel
z = (radioSuperficie + radioEsfera * 0.65) * sin(angulo)
```
El perfil debe usar el radio real de la malla a esa altura, no solo un cono ideal. Reservar primero posiciones explícitas; generar las restantes evitando colisiones entre esferas y verificando visibilidad respecto de las capas del árbol. Si una posición falla, probar ángulos alternativos con límite de intentos; reportar error de configuración si no existe espacio suficiente. Mantener determinismo por semilla y orden estable de IDs. Para cantidades distintas, repartir entre niveles según capacidad y agregar niveles cuando sea necesario dentro de la geometría disponible.

### 8. Interacción, cámara y estados
Estado de sesión: `openedIds: string[]`, `selectedId: string | null`, `phase: 'idle' | 'focusing' | 'modal' | 'returning' | 'celebration'`, `celebrationShown: boolean`. Progreso derivado de IDs únicos válidos. El estado abierto es independiente de la selección.

- idle → focusing: selección válida, guardar posición y target de cámara, bloquear nuevos clics y OrbitControls.
- focusing → modal: interpolar posición y target hacia la esfera en coordenadas mundiales; situar cámara hacia el exterior radial para evitar atravesar el árbol; marcar abierta al presentar el modal.
- modal → returning: cierre por botón, Escape o fondo según diseño; limpiar reproducción de contenido.
- returning → idle: restaurar pose guardada; habilitar controles.
- returning → celebration: si todas están abiertas y aún no se celebró; al cerrar, volver a idle.

Usar interpolación dependiente del tiempo (aprox. 500–800 ms), no del número de frames. Cancelar transiciones al desmontar. Respetar prefers-reduced-motion mediante transiciones instantáneas y desactivación de rotación automática y partículas intensas.

Cada esfera pendiente usa material con emissiveIntensity modulada suavemente mediante seno y desfase estable. Evitar luces puntuales por esfera y cambios de estado React por frame. Las abiertas tienen emisión cero. Un halo opcional puede reforzar el brillo sin postprocesado pesado.

### 9. Audio y multimedia
- Texto: renderizado como texto seguro, sin HTML arbitrario.
- Imagen: alt obligatorio, ajuste contain, carga diferida, fallback si falla.
- Música local: reproductor HTML audio con play/pause, progreso y volumen.
- Spotify/YouTube: enlace externo seguro y, cuando sea viable, embed oficial opcional; no descargar audio de proveedores ni garantizar reproducción completa. Si falla el embed, conservar enlace.
- Música ambiental: inicia únicamente tras acción explícita del usuario; loop y volumen inicial bajo. El control permanece visible.
- Al iniciar canción local, pausar ambiente; al cerrar, restaurarlo solo si estaba reproduciéndose. Para embeds externos, pausar ambiente mientras el modal musical está abierto, ya que no siempre se puede detectar su reproducción. Desmontar embed al cerrar. Capturar errores de play() y mostrar estado real.
- Usar archivos propios o autorizados. Un despliegue estático no protege mensajes ni fotos privadas: los assets y configuración pueden ser accesibles por URL o inspección.

### 10. Regalos y extensibilidad
`Gift` recibe `GiftConfig` y un callback opcional `onSelect`. El MVP configura todos con `interaction.enabled = false`; no registra selección efectiva, no modifica progreso y no muestra indicaciones de apertura. La lógica futura podrá habilitar regalos por ID y reutilizar ContentRenderer sin cambiar la geometría. Mantener IDs de regalos separados de IDs de esferas.

### 11. Plan de implementación por fases
| Fase | Trabajo | Criterio de aceptación |
|---|---|---|
| 0 | Inicializar Vite, dependencias, estructura, tipos y configuración | Build y typecheck correctos; configuración validada |
| 1 | Canvas, cámara, árbol low poly, suelo y luces | Árbol completo visible; rotación automática/manual 360° en móvil y escritorio |
| 2 | Generador determinista, mallas de esferas, pulso | 12 esferas visibles, sin solapamientos evidentes; override de posición funcional |
| 3 | Store, selección, enfoque y retorno de cámara | Clic abre modal; arrastre no abre; cierre restaura pose; esfera abierta deja de pulsar |
| 4 | Renderizadores texto, imagen y música | Los tres tipos funcionan; fallos multimedia tienen fallback; reapertura válida |
| 5 | Regalos y contratos de interacción futura | Regalos visibles, sin acción ni cambio de progreso |
| 6 | Contador, reinicio y celebración | Cada ID cuenta una vez; 12/12 dispara celebración una vez; recarga vuelve a cero |
| 7 | Audio ambiental, estilo, nieve opcional | Audio opt-in y sin solapamiento con canciones locales; estilo coherente |
| 8 | Accesibilidad, pruebas, rendimiento y despliegue | Build de producción, pruebas aprobadas, verificación táctil y enlace funcional |

Orden recomendado para hoy: fases 0–6 primero, luego audio y pulido. Presupuesto orientativo: 6–9 horas para MVP con geometría procedural simple y assets listos; no es garantía. Si falta tiempo, eliminar nieve, bloom y embeds opcionales antes de recortar funcionalidades principales.

### 12. Calidad y pruebas
- Unitarias: determinismo, número de posiciones, overrides, detección de colisiones, IDs duplicados, reapertura sin duplicar progreso, celebración única y reinicio de estado.
- Integración/manual: seleccionar cada tipo, cerrar con Escape, rotar tras cierre, clic rápido repetido, arrastre táctil, orientación vertical y horizontal, fallo de imagen/audio, enlace externo, recarga durante modal y final.
- Accesibilidad: modal con role dialog, aria-modal, foco atrapado y restaurado; botones con etiquetas; lista HTML alternativa para seleccionar todas las esferas por teclado; estado abierto anunciado sin depender solo del color; reducir movimiento y evitar destellos rápidos.
- Rendimiento: reutilizar geometrías, limitar DPR (por ejemplo 1–1.5), evitar sombras costosas en móvil y luces por esfera, comprimir imágenes, limitar partículas y no precargar todas las canciones. Objetivo orientativo: interacción fluida, al menos 30 FPS en móvil de gama media y 60 FPS cuando el dispositivo lo permita. Medir en dispositivos reales; no asumir resultados.
- Fallback WebGL: mostrar lista HTML de agradecimientos con los mismos modales y progreso si no puede renderizarse la escena.

### 13. Entrega y definición de terminado
Ejecutar `npm run build`, `npm run test` (configurar script Vitest) y `npx tsc --noEmit` con configuración que incluya el código de aplicación, además de lint si está configurado. Desplegar en Vercel usando salida `dist`. Revisar rutas y archivos multimedia en el entorno publicado. Preparar README con instrucciones de instalación, personalización, créditos y limitaciones de privacidad.

El MVP está terminado cuando el destinatario puede descubrir las 12 esferas, reabrirlas, distinguir pendientes de abiertas, disfrutar los tres tipos de contenido y recibir el mensaje final, tanto desde móvil como escritorio, sin que los regalos decorativos interfieran.

### 14. Instrucciones para Codex
Implementar por fases, sin anticipar backend ni editor. Antes de cada fase revisar los contratos existentes; al finalizar ejecutar las comprobaciones aplicables y registrar archivos modificados, pruebas y pendientes. No introducir contenido personal inventado. Usar assets provisionales propios o autorizados y dejar clara su sustitución. No avanzar sobre errores de compilación. Priorizar una experiencia funcional y accesible frente a efectos visuales costosos.
