import { Suspense, useEffect, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls } from '@react-three/drei';
import { ChristmasTree } from './ChristmasTree';
import { Gift } from './Gift';
import { Snow } from './Snow';
import { CameraController } from './CameraController';
import type { ExperienceConfig } from '../../types/experience';
import { useExperienceStore } from '../../stores/experienceStore';

export function ChristmasScene({ config }: { config: ExperienceConfig }) {
    const phase = useExperienceStore((state) => state.phase);
    const [reducedMotion, setReducedMotion] = useState(false);
    useEffect(() => {
        const query = window.matchMedia('(prefers-reduced-motion: reduce)');
        setReducedMotion(query.matches);
        const update = () => setReducedMotion(query.matches);
        query.addEventListener('change', update);
        return () => query.removeEventListener('change', update);
    }, []);
    return (
        <Canvas
            shadows
            dpr={[1, 1.5]}
            camera={{ position: [5.4, 4.9, 7.4], fov: 36, near: 0.1, far: 100 }}
            gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
            onPointerMissed={() => undefined}
        >
            <ambientLight intensity={1.45} color="#fff8e9" />
            <directionalLight position={[4, 7, 4]} intensity={2.25} color="#fff5dc" castShadow shadow-mapSize={[1024, 1024]} />
            <pointLight position={[-4, 3, -3]} intensity={0.65} color="#d6f2df" />
            <Suspense fallback={null}>
                <group position={[0, 0, 0]}>
                    <ChristmasTree ornaments={config.ornaments} seed={config.seed} />
                    {config.gifts.map((gift) => <Gift key={gift.id} gift={gift} />)}
                </group>
                <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.08, 0]} receiveShadow>
                    <circleGeometry args={[6, 64]} />
                    <meshStandardMaterial color="#ded9cc" roughness={1} />
                </mesh>
                <mesh position={[0, -0.005, 0]} receiveShadow castShadow>
                    <cylinderGeometry args={[3.25, 3.34, 0.15, 64]} />
                    <meshStandardMaterial color="#c1c7b8" roughness={0.94} />
                </mesh>
                <Snow seed={config.seed} />
            </Suspense>
            <OrbitControls
                makeDefault
                target={[0, 2.35, 0]}
                minDistance={5.7}
                maxDistance={11}
                minPolarAngle={Math.PI * 0.22}
                maxPolarAngle={Math.PI * 0.49}
                autoRotate={!reducedMotion && phase === 'idle'}
                autoRotateSpeed={0.42}
                enablePan={false}
                enableZoom={false}
                enabled={phase === 'idle'}
                touches={{ ONE: 0, TWO: 2 }}
            />
            <CameraController />
        </Canvas>
    );
}
