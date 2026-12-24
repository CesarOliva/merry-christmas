import { useEffect, useRef, useState } from 'react';

export function useAudioController(src: string, volume = 0.7) {
    const audioRef = useRef<HTMLAudioElement | null>(null);
    const [playing, setPlaying] = useState(false);
    const [error, setError] = useState(false);
    const [progress, setProgress] = useState(0);
    useEffect(() => {
        const audio = audioRef.current;
        if (!audio) return;
        audio.volume = volume;
        const update = () => setProgress(audio.duration ? audio.currentTime / audio.duration : 0);
        const ended = () => setPlaying(false);
        audio.addEventListener('timeupdate', update);
        audio.addEventListener('ended', ended);
        audio.addEventListener('error', () => setError(true), { once: true });
        return () => {
            audio.pause();
            audio.removeEventListener('timeupdate', update);
            audio.removeEventListener('ended', ended);
        };
    }, [src, volume]);
    const toggle = async () => {
        const audio = audioRef.current;
        if (!audio) return;
        try {
            if (audio.paused) {
                await audio.play();
                setPlaying(true);
            } else {
                audio.pause();
                setPlaying(false);
            }
        } catch {
            setError(true);
            setPlaying(false);
        }
    };
    return { audioRef, playing, error, progress, toggle };
}
