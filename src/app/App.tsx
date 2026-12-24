import { Component, useMemo, useState, type ErrorInfo, type ReactNode } from 'react';
import { Sparkles } from 'lucide-react';
import { ChristmasScene } from '../components/scene/ChristmasScene';
import { AudioControls } from '../components/ui/AudioControls';
import { FinalCelebration } from '../components/ui/FinalCelebration';
import { OrnamentModal } from '../components/ui/OrnamentModal';
import { ProgressIndicator } from '../components/ui/ProgressIndicator';
import { experience } from '../config/experience';
import { useExperienceStore } from '../stores/experienceStore';
import { validateConfig } from '../utils/validateConfig';

class SceneBoundary extends Component<{ children: ReactNode; onFailure: () => void }, { failed: boolean }> {
    state = { failed: false };

    static getDerivedStateFromError() {
        return { failed: true };
    }

    componentDidCatch(_error: Error, _info: ErrorInfo) {
        this.props.onFailure();
    }

    render() {
        return this.state.failed ? null : this.props.children;
    }
}

export function App() {
    const openedIds = useExperienceStore((state) => state.openedIds);
    const selectedId = useExperienceStore((state) => state.selectedId);
    const [sceneFailed, setSceneFailed] = useState(false);
    const configErrors = useMemo(() => validateConfig(experience), []);
    const selected = experience.ornaments.find((ornament) => ornament.id === selectedId);
    return <main className="experience-shell">
        <div className="scene-wrap" aria-label="Escena 3D de un árbol navideño"><div className="scene-glow" />
            {sceneFailed ? <div className="scene-fallback">La escena 3D no está disponible en este navegador.</div> : <div className="canvas-holder"><SceneBoundary onFailure={() => setSceneFailed(true)}><ChristmasScene config={experience} /></SceneBoundary></div>}
            <div className="scene-caption"><span className="caption-line" />GIRA EL ÁRBOL · TOCA LAS ESFERAS<span className="caption-line" /></div>
        </div>
        <section className="hero" id="inicio"><span className="eyebrow"><Sparkles size={13} strokeWidth={1.6} /> UNA PEQUEÑA PAUSA PARA AGRADECER</span><h1>{experience.title}</h1><p>Hay algo bonito esperándote en cada esfera.</p></section>
        <aside className="progress-panel"><ProgressIndicator opened={new Set(openedIds).size} total={experience.ornaments.length} /><AudioControls src={experience.ambientAudio?.src} volume={experience.ambientAudio?.volume} /></aside>
        {configErrors.length > 0 && <div className="sr-only" role="alert">Hay errores en la configuración: {configErrors.join(', ')}</div>}
        <OrnamentModal ornament={selected} total={experience.ornaments.length} />
        <FinalCelebration message={experience.finalMessage} />
    </main>;
}
