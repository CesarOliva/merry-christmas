import type { ExperienceConfig } from '../types/experience';

const localAsset = /^\/assets\/(images|audio)\/[\w.-]+$/;

export function validateConfig(config: ExperienceConfig): string[] {
    const errors: string[] = [];
    const ids = new Set<string>();
    for (const ornament of config.ornaments) {
        if (ids.has(ornament.id)) errors.push(`ID de esfera duplicado: ${ornament.id}`);
        ids.add(ornament.id);
        if (ornament.position?.some((coordinate) => !Number.isFinite(coordinate))) {
            errors.push(`Posición inválida en ${ornament.id}`);
        }
        if (ornament.radius !== undefined && ornament.radius <= 0) errors.push(`Radio inválido en ${ornament.id}`);
        if (ornament.content.type === 'image') {
            if (!ornament.content.alt.trim()) errors.push(`La imagen ${ornament.id} necesita texto alternativo`);
            if (!localAsset.test(ornament.content.src) || !ornament.content.src.startsWith('/assets/images/')) {
                errors.push(`Ruta de imagen inválida en ${ornament.id}`);
            }
        }
        if (ornament.content.type === 'music') {
            if (!localAsset.test(ornament.content.fallbackSrc) || !ornament.content.fallbackSrc.startsWith('/assets/audio/')) {
                errors.push(`Ruta de audio local inválida en ${ornament.id}`);
            }
            try {
                const url = new URL(ornament.content.url);
                if (url.protocol !== 'https:' || url.hostname !== 'open.spotify.com' || !/^\/embed\/track\/[A-Za-z0-9]+$/.test(url.pathname)) {
                    errors.push(`URL de Spotify inválida en ${ornament.id}`);
                }
            } catch {
                errors.push(`URL de Spotify inválida en ${ornament.id}`);
            }
        }
    }
    const giftIds = new Set<string>();
    for (const gift of config.gifts) {
        if (giftIds.has(gift.id) || ids.has(gift.id)) errors.push(`ID de regalo duplicado: ${gift.id}`);
        giftIds.add(gift.id);
        if (gift.position.some((value) => !Number.isFinite(value))) errors.push(`Posición inválida en ${gift.id}`);
        if (gift.size.some((value) => !Number.isFinite(value) || value <= 0)) errors.push(`Tamaño inválido en ${gift.id}`);
    }
    if (config.ambientAudio && (!localAsset.test(config.ambientAudio.src) || !config.ambientAudio.src.startsWith('/assets/audio/'))) {
        errors.push('Ruta de audio ambiental inválida');
    }
    if (config.ambientAudio && (!Number.isFinite(config.ambientAudio.volume) || config.ambientAudio.volume < 0 || config.ambientAudio.volume > 1)) {
        errors.push('Volumen ambiental fuera del rango 0–1');
    }
    return errors;
}
