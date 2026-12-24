import { useMemo } from 'react';
import { useFrame } from '@react-three/fiber';
import { useRef } from 'react';
import * as THREE from 'three';
import type { OrnamentConfig } from '../../types/experience';
import { generateOrnamentPositions } from '../../utils/generateOrnamentPositions';
import { useExperienceStore } from '../../stores/experienceStore';
import { createCanopyGeometry, createSnowGeometry, createStarShape, treeTiers } from './treeGeometry';
import { TreeLights } from './TreeLights';

interface ChristmasTreeProps {
    ornaments: OrnamentConfig[];
    seed: number;
}

function Ornament({ ornament, position, onSelect }: { ornament: OrnamentConfig; position: [number, number, number]; onSelect: (id: string) => void }) {
    const material = useRef<THREE.MeshStandardMaterial>(null);
    const opened = useExperienceStore((state) => state.openedIds.includes(ornament.id));
    useFrame(({ clock }) => {
        if (material.current) {
            const blinkPhase = (clock.elapsedTime * 0.72 + ornament.id.charCodeAt(2) * 0.19) % 1;
            const brightness = blinkPhase < 0.38 ? Math.sin((blinkPhase / 0.38) * Math.PI) * 1.35 : 0;
            material.current.emissiveIntensity = opened ? 0 : brightness;
            material.current.roughness = opened ? 0.58 : 0.2;
        }
    });
    return (
        <mesh name={ornament.id} position={position} onClick={(event) => { event.stopPropagation(); onSelect(ornament.id); }}>
            <sphereGeometry args={[ornament.radius ?? 0.14, 24, 18]} />
            <meshStandardMaterial ref={material} color={ornament.color} emissive={ornament.color} metalness={0.12} roughness={0.2} />
        </mesh>
    );
}

export function ChristmasTree({ ornaments, seed }: ChristmasTreeProps) {
    const open = useExperienceStore((state) => state.open);
    const positions = useMemo(() => generateOrnamentPositions(ornaments, seed), [ornaments, seed]);
    const snow = useMemo(() => createSnowGeometry(seed), [seed]);
    const star = useMemo(() => createStarShape(), []);
    const canopies = useMemo(() => treeTiers.map((tier) => createCanopyGeometry(tier)), []);
    return (
        <group>
            <mesh position={[0, 0.55, 0]} castShadow>
                <cylinderGeometry args={[0.18, 0.22, 0.96, 16]} />
                <meshStandardMaterial color="#754629" roughness={0.76} />
            </mesh>
            {treeTiers.map((tier, index) => (
                <mesh key={index} position={[0, tier.y, 0]} geometry={canopies[index]} castShadow receiveShadow>
                    <meshStandardMaterial color={['#42b965', '#38ae59', '#31a552', '#2d9a4b'][index]} roughness={0.48} metalness={0.02} />
                </mesh>
            ))}
            <points geometry={snow}>
                <pointsMaterial color="#f7fff8" size={0.026} sizeAttenuation transparent opacity={0.82} />
            </points>
            <mesh position={[0, 4.92, 0]} rotation={[0, 0, 0]}>
                <extrudeGeometry args={[star, { depth: 0.1, bevelEnabled: true, bevelSegments: 3, steps: 1, bevelSize: 0.035, bevelThickness: 0.035 }]} />
                <meshStandardMaterial color="#e3b943" emissive="#ae7f0d" emissiveIntensity={0.14} metalness={0.52} roughness={0.32} />
            </mesh>
            <TreeLights />
            {ornaments.map((ornament) => (
                <Ornament key={ornament.id} ornament={ornament} position={positions[ornament.id]} onSelect={open} />
            ))}
        </group>
    );
}
