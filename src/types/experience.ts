export type Vec3 = [number, number, number];

export type Content =
    | { type: 'text'; text: string }
    | { type: 'image'; src: string; alt: string; caption?: string }
    | { type: 'music'; source: 'spotify'; url: string; fallbackSrc: string; coverSrc?: string; cardColor?: string; title: string; artist?: string };

export interface OrnamentConfig {
    id: string;
    title: string;
    color: string;
    radius?: number;
    position?: Vec3;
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

export type ExperiencePhase = 'idle' | 'focusing' | 'modal' | 'returning' | 'celebration';
