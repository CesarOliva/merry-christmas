import * as THREE from 'three';

export interface TreeTier {
    y: number;
    radius: number;
    height: number;
    scallops: number;
}

export const treeTiers: TreeTier[] = [
    { y: 1.03, radius: 1.62, height: 1.58, scallops: 8 },
    { y: 1.89, radius: 1.3, height: 1.42, scallops: 7 },
    { y: 2.73, radius: 0.98, height: 1.3, scallops: 7 },
    { y: 3.59, radius: 0.67, height: 1.15, scallops: 6 },
];

export function getTreeRadius(y: number): number {
    let radius = 0;
    for (const tier of treeTiers) {
        const localY = y - tier.y;
        if (localY < 0 || localY > tier.height) continue;
        const t = localY / tier.height;
        const current = tier.radius * Math.pow(Math.max(0, 1 - t), 0.68);
        radius = Math.max(radius, current);
    }
    return radius;
}

export function createCanopyGeometry(tier: TreeTier): THREE.BufferGeometry {
    const radialSegments = 96;
    const heightSegments = 48;
    const vertices: number[] = [];
    const indices: number[] = [];
    for (let yIndex = 0; yIndex <= heightSegments; yIndex += 1) {
        const t = yIndex / heightSegments;
        for (let segment = 0; segment <= radialSegments; segment += 1) {
            const angle = (segment / radialSegments) * Math.PI * 2;
            const taper = Math.pow(Math.max(0, 1 - t), 0.68);
            const scallop = Math.cos(angle * tier.scallops) * 0.07 * Math.pow(1 - t, 5);
            const flare = Math.sin(Math.PI * Math.min(1, t * 1.6)) * 0.045;
            const radius = tier.radius * (taper + scallop + flare);
            vertices.push(Math.cos(angle) * radius, t * tier.height, Math.sin(angle) * radius);
        }
    }
    for (let yIndex = 0; yIndex < heightSegments; yIndex += 1) {
        for (let segment = 0; segment < radialSegments; segment += 1) {
            const a = yIndex * (radialSegments + 1) + segment;
            const b = a + radialSegments + 1;
            indices.push(a, b, a + 1, b, b + 1, a + 1);
        }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(vertices, 3));
    geometry.setIndex(indices);
    geometry.computeVertexNormals();
    return geometry;
}

export function createSnowGeometry(seed: number): THREE.BufferGeometry {
    let value = seed >>> 0;
    const random = () => {
        value = (Math.imul(value, 1664525) + 1013904223) >>> 0;
        return value / 4294967296;
    };
    const points: number[] = [];
    for (const tier of treeTiers) {
        for (let index = 0; index < 48; index += 1) {
            const t = 0.08 + random() * 0.82;
            const angle = random() * Math.PI * 2;
            const taper = Math.pow(1 - t, 0.68);
            const radius = tier.radius * (taper + 0.025) + 0.012;
            points.push(
                Math.cos(angle) * radius,
                tier.y + tier.height * t,
                Math.sin(angle) * radius,
            );
        }
    }
    const geometry = new THREE.BufferGeometry();
    geometry.setAttribute('position', new THREE.Float32BufferAttribute(points, 3));
    return geometry;
}

export function createStarShape(): THREE.Shape {
    const shape = new THREE.Shape();
    for (let index = 0; index < 10; index += 1) {
        const angle = Math.PI / 2 + (index * Math.PI) / 5;
        const radius = index % 2 === 0 ? 0.28 : 0.13;
        const x = Math.cos(angle) * radius;
        const y = Math.sin(angle) * radius;
        if (index === 0) shape.moveTo(x, y);
        else shape.lineTo(x, y);
    }
    shape.closePath();
    return shape;
}
