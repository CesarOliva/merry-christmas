# Árbol de agradecimientos

Experiencia navideña estática en React, Vite, TypeScript y React Three Fiber. El progreso vive solo en memoria: recargar vuelve a iniciar el recorrido.

## Desarrollo

```bash
npm install
npm run dev
```

## Comprobaciones

```bash
npm run build
npm run test
npm run typecheck
```

## Personalización

Edita `src/config/experience.ts`, `src/config/ornaments.ts` y `src/config/gifts.ts`. Las canciones usan el iframe oficial de Spotify y reproducen el audio local de `fallbackSrc` si el embed no se inicializa. Cambia la URL por una ruta `https://open.spotify.com/embed/track/...` y conserva el archivo MP3 correspondiente en `public/assets/audio/`. Coloca las imágenes en `public/assets/images/` y configura el audio ambiental opcional en `public/assets/audio/`. El contenido de una app estática puede inspeccionarse y los recursos son accesibles mediante URL; no pongas aquí información privada.

La nieve y la música ambiental son opcionales. Los regalos están presentes como decoración. Vercel puede publicar la salida estática generada en `dist`.
