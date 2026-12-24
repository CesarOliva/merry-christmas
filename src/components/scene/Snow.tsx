import { useMemo } from 'react';
import * as THREE from 'three';

function createSnowfall(seed: number): THREE.BufferGeometry {
    let value = seed >>> 0;
    const random = () => {
        value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
        return value / 4294967296;
    };
    const positions: number[] = [];
    for (let index = 0; index < 180; index += 1) {
        positions.push((random() - 0.5) * 8, 0.35 + random() * 4.6, (random() - 0.5) * 6);
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(positions, 3));
    return geometry;
}

export function Snow({ seed }: { seed: number }) {
    const geometry = useMemo(() => createSnowfall(seed + 31), [seed]);
    return (
        <points geometry={geometry} renderOrder={2}>
            <pointsMaterial color="#ffffff" size={0.052} sizeAttenuation transparent opacity={0.78} depthWrite={false} />
        </points>
    );
}
