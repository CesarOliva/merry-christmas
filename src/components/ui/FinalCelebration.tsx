import { AnimatePresence, motion } from 'framer-motion';
import { useExperienceStore } from '../../stores/experienceStore';

export function FinalCelebration({ message }: { message: string }) {
    const active = useExperienceStore((state) => state.phase === 'celebration');
    const finish = useExperienceStore((state) => state.finishCelebration);
    return <AnimatePresence>{active && <motion.div className="celebration-backdrop" initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }}><motion.div className="celebration-card" initial={{ opacity: 0, y: 20, scale: 0.96 }} animate={{ opacity: 1, y: 0, scale: 1 }}><span className="celebration-star">✳</span><span className="modal-kicker">CON TODO MI CARIÑO</span><h2>Un árbol lleno<br />de gratitud</h2><p>{message}</p><button className="primary-button" onClick={finish}>Seguir explorando</button></motion.div></motion.div>}</AnimatePresence>;
}
