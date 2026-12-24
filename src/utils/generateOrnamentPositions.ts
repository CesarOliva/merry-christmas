import type { OrnamentConfig, Vec3 } from '../types/experience';

const levels = [
    { y: 1.47, radius: 1.29 },
    { y: 2.3, radius: 1.06 },
    { y: 3.17, radius: 0.76 },
];

function randomFor(seed: number): () => number {
    let value = seed >>> 0;
    return () => {
        value += 0x6d2b79f5;
        let next = value;
        next = Math.imul(next ^ (next >>> 15), next | 1);
        next ^= next + Math.imul(next ^ (next >>> 7), next | 61);
        return ((next ^ (next >>> 14)) >>> 0) / 4294967296;
    };
}

export function generateOrnamentPositions(
    ornaments: OrnamentConfig[],
    seed: number,
): Record<string, Vec3> {
    const positions: Record<string, Vec3> = {};
    const random = randomFor(seed);
    const reserved: Array<{ id: string; position: Vec3; radius: number }> = [];
    for (const ornament of ornaments) {
        if (ornament.position) {
            positions[ornament.id] = ornament.position;
            reserved.push({ id: ornament.id, position: ornament.position, radius: ornament.radius ?? 0.13 });
        }
    }

    const generated = ornaments.filter((ornament) => !ornament.position);
    generated.forEach((ornament, index) => {
        const levelIndex = Math.floor(index / 4);
        const withinLevel = index % 4;
        const level = levels[levelIndex % levels.length];
        const extraLevel = Math.floor(levelIndex / levels.length);
        const y = level.y + extraLevel * 0.72;
        const surfaceRadius = Math.max(0.26, level.radius - extraLevel * 0.11);
        const radius = ornament.radius ?? 0.13;
        const jitter = (random() - 0.5) * 0.12;
        const start = withinLevel * (Math.PI / 2) + (levelIndex % 2) * Math.PI / 4 + jitter;
        let found: Vec3 | undefined;

        for (let attempt = 0; attempt < 64; attempt += 1) {
            const angle = start + attempt * 0.17;
            const distance = surfaceRadius + radius * 0.48;
            const candidate: Vec3 = [Math.cos(angle) * distance, y, Math.sin(angle) * distance];
            const collision = reserved.some((item) => {
                const dx = candidate[0] - item.position[0];
                const dy = candidate[1] - item.position[1];
                const dz = candidate[2] - item.position[2];
                return Math.hypot(dx, dy, dz) < radius + item.radius + 0.13;
            });
            if (!collision) {
                found = candidate;
                break;
            }
        }

        if (!found) {
            throw new Error(`No se pudo ubicar el adorno "${ornament.id}" sin colisiones.`);
        }
        positions[ornament.id] = found;
        reserved.push({ id: ornament.id, position: found, radius });
    });
    return positions;
}
