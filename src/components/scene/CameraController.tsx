import { useEffect, useRef } from 'react';
import { useFrame, useThree } from '@react-three/fiber';
import type { OrbitControls as OrbitControlsImpl } from 'three-stdlib';
import * as THREE from 'three';
import { useExperienceStore } from '../../stores/experienceStore';

export function CameraController() {
    const camera = useThree((state) => state.camera);
    const scene = useThree((state) => state.scene);
    const controls = useThree((state) => state.controls) as OrbitControlsImpl | null;
    const phase = useExperienceStore((state) => state.phase);
    const selectedId = useExperienceStore((state) => state.selectedId);
    const goal = useRef<{ position: THREE.Vector3; target: THREE.Vector3; origin: THREE.Vector3; originTarget: THREE.Vector3; started: number; returning: boolean } | null>(null);
    const saved = useRef<{ position: THREE.Vector3; target: THREE.Vector3 } | null>(null);
    const duration = useRef(650);

    useEffect(() => {
        if (!controls) return;
        if (phase === 'focusing' && selectedId) {
            const object = scene.getObjectByName(selectedId);
            if (!object) return;
            const target = object.getWorldPosition(new THREE.Vector3());
            const outward = new THREE.Vector3(target.x, 0, target.z).normalize();
            if (outward.lengthSq() === 0) outward.set(0, 0, 1);
            saved.current = { position: camera.position.clone(), target: controls.target.clone() };
            goal.current = {
                position: target.clone().add(outward.multiplyScalar(4.1)).add(new THREE.Vector3(0, 1.25, 0)),
                target,
                origin: camera.position.clone(),
                originTarget: controls.target.clone(),
                started: performance.now(),
                returning: false,
            };
            duration.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 650;
        } else if (phase === 'returning' && saved.current) {
            goal.current = {
                ...saved.current,
                origin: camera.position.clone(),
                originTarget: controls.target.clone(),
                started: performance.now(),
                returning: true,
            };
            duration.current = window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 1 : 380;
        } else if (phase === 'modal') {
            goal.current = null;
        }
    }, [phase, selectedId, scene, camera, controls]);

    useFrame(() => {
        if (!goal.current || !controls) return;
        const progress = Math.min(1, (performance.now() - goal.current.started) / duration.current);
        const eased = 1 - Math.pow(1 - progress, 3);
        camera.position.lerpVectors(goal.current.origin, goal.current.position, eased);
        controls.target.lerpVectors(goal.current.originTarget, goal.current.target, eased);
        controls.update();
        if (progress >= 1) {
            const returning = goal.current.returning;
            goal.current = null;
            if (returning) saved.current = null;
        }
    });
    return null;
}
