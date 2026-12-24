import { useMemo } from 'react';
import * as THREE from 'three';
import { getTreeRadius } from './treeGeometry';

const bulbs = Array.from({ length: 72 }, (_, index) => index / 72);

function positionOnGarland(progress: number): THREE.Vector3 {
    const y = 1.21 + progress * 3.18;
    const angle = progress * Math.PI * 2 * 3.1 - Math.PI / 2;
    const radius = getTreeRadius(y) + 0.025;
    return new THREE.Vector3(Math.cos(angle) * radius, y, Math.sin(angle) * radius);
}

export function TreeLights() {
    const curve = useMemo(() => new THREE.CatmullRomCurve3(bulbs.map(positionOnGarland)), []);
    return (
        <group>
            <mesh>
                <tubeGeometry args={[curve, 280, 0.012, 5, false]} />
                <meshStandardMaterial color="#9b7841" metalness={0.65} roughness={0.4} />
            </mesh>
            {bulbs.map((progress, index) => {
                const position = positionOnGarland(progress);
                return (
                    <mesh key={index} position={position}>
                        <sphereGeometry args={[0.043, 10, 8]} />
                        <meshStandardMaterial
                            color={index % 5 === 0 ? '#f4e4b6' : '#e9b959'}
                            emissive={index % 5 === 0 ? '#fff0c8' : '#e5a82e'}
                            emissiveIntensity={0.85}
                            roughness={0.25}
                        />
                    </mesh>
                );
            })}
        </group>
    );
}
