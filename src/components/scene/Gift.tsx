import type { GiftConfig } from '../../types/experience';

export function Gift({ gift }: { gift: GiftConfig }) {
    const [width, height, depth] = gift.size;
    return (
        <group position={gift.position} rotation={[0, gift.rotationY ?? 0, 0]}>
            <mesh position={[0, height / 2, 0]} castShadow>
                <boxGeometry args={[width, height, depth]} />
                <meshStandardMaterial color={gift.color} roughness={0.58} />
            </mesh>
            <mesh position={[0, height / 2, 0]}>
                <boxGeometry args={[width * 0.17, height + 0.012, depth + 0.012]} />
                <meshStandardMaterial color={gift.ribbonColor} roughness={0.48} />
            </mesh>
            <mesh position={[0, height + 0.015, 0]}>
                <boxGeometry args={[width + 0.012, height * 0.13, depth + 0.012]} />
                <meshStandardMaterial color={gift.ribbonColor} roughness={0.48} />
            </mesh>
            <mesh position={[0, height / 2, 0]}>
                <boxGeometry args={[width + 0.012, height + 0.012, depth * 0.14]} />
                <meshStandardMaterial color={gift.ribbonColor} roughness={0.48} />
            </mesh>
            <mesh position={[-width * 0.13, height + 0.11, 0]} rotation={[Math.PI / 2, 0, -0.2]}>
                <torusGeometry args={[width * 0.12, 0.035, 8, 16]} />
                <meshStandardMaterial color={gift.ribbonColor} metalness={0.12} roughness={0.36} />
            </mesh>
            <mesh position={[width * 0.13, height + 0.11, 0]} rotation={[Math.PI / 2, 0, 0.2]}>
                <torusGeometry args={[width * 0.12, 0.035, 8, 16]} />
                <meshStandardMaterial color={gift.ribbonColor} metalness={0.12} roughness={0.36} />
            </mesh>
            <mesh position={[0, height + 0.11, 0]}>
                <sphereGeometry args={[0.055, 12, 10]} />
                <meshStandardMaterial color={gift.ribbonColor} roughness={0.32} />
            </mesh>
        </group>
    );
}
