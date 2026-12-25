import { useAudioController } from '../../hooks/useAudioController';
import { resolveAssetUrl } from '../../utils/resolveAssetUrl';

export function AudioControls({ src, volume }: { src?: string; volume?: number }) {
    const { audioRef, playing, error, toggle } = useAudioController(src ?? '', volume ?? 0.18);
    if (!src) return <span className="ambient-hint">Una pausa para mirar alrededor</span>;
    return <div className="ambient-control"><audio ref={audioRef} src={resolveAssetUrl(src)} loop preload="none" /><button onClick={toggle} className="ambient-button" aria-label={playing ? 'Pausar música ambiental' : 'Reproducir música ambiental'}>{playing ? 'Ⅱ' : '♫'}</button><span>{playing ? 'Música encendida' : 'Música ambiental'}</span>{error && <span className="sr-only">No se pudo reproducir el audio ambiental.</span>}</div>;
}
