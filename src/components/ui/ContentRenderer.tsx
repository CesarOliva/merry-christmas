import { useRef, useState, type CSSProperties } from 'react';
import { MoreHorizontal, Music2, Pause, Play } from 'lucide-react';
import type { Content } from '../../types/experience';
import { resolveAssetUrl } from '../../utils/resolveAssetUrl';

interface SpotifyEmbedController {
    addListener: (event: 'ready', listener: () => void) => void;
    destroy: () => void;
}

interface SpotifyIframeApi {
    createController: (
        element: HTMLElement,
        options: { url: string; width: number; height: number },
        callback: (controller: SpotifyEmbedController) => void,
    ) => void;
}

declare global {
    interface Window {
        onSpotifyIframeApiReady?: (api: SpotifyIframeApi) => void;
    }
}

function SpotifyMark() {
    return (
        <svg className="song-card__spotify-mark" viewBox="0 0 32 32" role="img" aria-label="Spotify">
            <circle cx="16" cy="16" r="15" fill="white" />
            <path d="M8 12.1c5.5-1.5 11.3-.9 16 2" fill="none" stroke="var(--song-card-color)" strokeWidth="2.1" strokeLinecap="round" />
            <path d="M9 16.3c4.5-1.2 9.5-.6 13.4 1.7" fill="none" stroke="var(--song-card-color)" strokeWidth="1.8" strokeLinecap="round" />
            <path d="M10.1 20.2c3.7-.8 7.5-.3 10.5 1.4" fill="none" stroke="var(--song-card-color)" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
    );
}

function formatTime(seconds: number) {
    if (!Number.isFinite(seconds)) return '00:00';
    const minutes = Math.floor(seconds / 60).toString().padStart(2, '0');
    const remainder = Math.floor(seconds % 60).toString().padStart(2, '0');
    return `${minutes}:${remainder}`;
}

function SpotifyPlayer({ content }: { content: Extract<Content, { type: 'music' }> }) {
    const audioRef = useRef<HTMLAudioElement>(null);
    const [playing, setPlaying] = useState(false);
    const [currentTime, setCurrentTime] = useState(0);
    const [duration, setDuration] = useState(0);
    const [imageFailed, setImageFailed] = useState(false);
    const trackUrl = content.url.replace('/embed/track/', '/track/').split('?')[0];
    const progress = duration > 0 ? (currentTime / duration) * 100 : 0;

    const togglePlayback = async () => {
        const audio = audioRef.current;
        if (!audio) return;
        if (audio.paused) {
            try {
                await audio.play();
            } catch {
                setPlaying(false);
            }
        } else {
            audio.pause();
        }
    };

    return (
        <article
            className="song-card"
            style={{
                backgroundColor: content.cardColor ?? '#9f0007',
                '--song-card-color': content.cardColor ?? '#9f0007',
            } as CSSProperties}
        >
            <a className="song-card__cover-link" href={trackUrl} target="_blank" rel="noreferrer" aria-label={`Abrir ${content.title} en Spotify`}>
                {imageFailed ? (
                    <span className="song-card__cover-fallback"><Music2 aria-hidden="true" /></span>
                ) : (
                    <img className="song-card__cover" src={content.coverSrc ? resolveAssetUrl(content.coverSrc) : ''} alt={`Portada de ${content.title}`} onError={() => setImageFailed(true)} />
                )}
            </a>
            <div className="song-card__body">
                <a className="song-card__spotify-link" href={trackUrl} target="_blank" rel="noreferrer" aria-label={`Reproducir ${content.title} en Spotify`}>
                    <SpotifyMark />
                </a>
                <div className="song-card__metadata">
                    <h3>{content.title}</h3>
                    <p>{content.artist ?? 'Artista'}</p>
                </div>
                <div className="song-card__controls">
                    <div className="song-card__timeline" aria-label={`Progreso ${formatTime(currentTime)} de ${formatTime(duration)}`}>
                        <span style={{ width: `${progress}%` }} />
                    </div>
                    <span className="song-card__time">{duration ? formatTime(duration) : '--:--'}</span>
                    <button className="song-card__more" type="button" aria-label="Más opciones" onClick={() => window.open(trackUrl, '_blank', 'noopener,noreferrer')}>
                        <MoreHorizontal size={23} />
                    </button>
                    <button className="song-card__play" type="button" onClick={togglePlayback} aria-label={playing ? `Pausar ${content.title}` : `Reproducir ${content.title} en audio local`}>
                        {playing ? <Pause size={20} fill="currentColor" /> : <Play size={20} fill="currentColor" />}
                    </button>
                </div>
            </div>
            <audio
                ref={audioRef}
                src={resolveAssetUrl(content.fallbackSrc)}
                preload="metadata"
                onPlay={() => setPlaying(true)}
                onPause={() => setPlaying(false)}
                onEnded={() => setPlaying(false)}
                onDurationChange={(event) => setDuration(event.currentTarget.duration)}
                onTimeUpdate={(event) => setCurrentTime(event.currentTarget.currentTime)}
            />
        </article>
    );
}

export function ContentRenderer({ content }: { content: Content }) {
    const [imageFailed, setImageFailed] = useState(false);
    if (content.type === 'text') return <p className="message-text">{content.text}</p>;
    if (content.type === 'image') {
        return imageFailed
            ? <div className="media-fallback" role="status">La imagen todavía no está disponible. Puedes agregarla en <code>{content.src}</code>.</div>
            : <figure className="memory-image"><img src={resolveAssetUrl(content.src)} alt={content.alt} loading="lazy" onError={() => setImageFailed(true)} />{content.caption && <figcaption>{content.caption}</figcaption>}</figure>;
    }
    return <SpotifyPlayer content={content} />;
}
