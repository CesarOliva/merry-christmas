import { useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { X } from 'lucide-react';
import type { OrnamentConfig } from '../../types/experience';
import { useExperienceStore } from '../../stores/experienceStore';
import { ContentRenderer } from './ContentRenderer';

export function OrnamentModal({ ornament, total }: { ornament?: OrnamentConfig; total: number }) {
    const phase = useExperienceStore((state) => state.phase);
    const present = useExperienceStore((state) => state.present);
    const close = useExperienceStore((state) => state.close);
    const finishReturn = useExperienceStore((state) => state.finishReturn);
    const dialogRef = useRef<HTMLElement>(null);
    const titleRef = useRef<HTMLHeadingElement>(null);
    const restoreFocus = useRef<HTMLElement | null>(null);
    const visible = phase === 'focusing' || phase === 'modal';

    useEffect(() => {
        if (phase !== 'focusing') return;
        const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        const timer = window.setTimeout(() => present(total), reducedMotion ? 0 : 650);
        return () => window.clearTimeout(timer);
    }, [phase, present, total]);

    useEffect(() => {
        if (phase === 'focusing') {
            restoreFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null;
        }
        if (phase === 'modal') titleRef.current?.focus();
        if (phase === 'idle') restoreFocus.current?.focus();
    }, [phase]);

    useEffect(() => {
        if (phase !== 'modal') return;
        const handleKeyDown = (event: KeyboardEvent) => {
            if (event.key === 'Escape') {
                close();
                return;
            }
            if (event.key !== 'Tab' || !dialogRef.current) return;
            const focusable = Array.from(dialogRef.current.querySelectorAll<HTMLElement>('button, a[href], [tabindex]:not([tabindex="-1"])'));
            const first = focusable[0];
            const last = focusable[focusable.length - 1];
            if (event.shiftKey && document.activeElement === first) {
                event.preventDefault();
                last?.focus();
            } else if (!event.shiftKey && document.activeElement === last) {
                event.preventDefault();
                first?.focus();
            }
        };
        window.addEventListener('keydown', handleKeyDown);
        return () => window.removeEventListener('keydown', handleKeyDown);
    }, [phase, close]);

    useEffect(() => {
        if (phase !== 'returning') return;
        const timer = window.setTimeout(() => finishReturn(total), 380);
        return () => window.clearTimeout(timer);
    }, [phase, finishReturn, total]);

    return (
        <AnimatePresence>
            {visible && ornament && (
                <motion.div
                    className="modal-backdrop"
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    exit={{ opacity: 0 }}
                    onMouseDown={(event) => {
                        if (event.target === event.currentTarget && phase === 'modal') close();
                    }}
                >
                    <motion.section
                        ref={dialogRef}
                        className={`memory-modal${ornament.content.type === 'music' ? ' memory-modal--music' : ''}`}
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="memory-title"
                        initial={{ opacity: 0, y: 18, scale: 0.97 }}
                        animate={{ opacity: 1, y: 0, scale: 1 }}
                        exit={{ opacity: 0, y: 10, scale: 0.98 }}
                        transition={{ duration: 0.25 }}
                    >
                        <button className="modal-close" onClick={close} aria-label="Cerrar agradecimiento"><X size={19} /></button>
                        <span className="modal-kicker">UN RECUERDO EN EL ÁRBOL</span>
                        <h2 id="memory-title" ref={titleRef} tabIndex={-1}>{ornament.title}</h2>
                        <div className="modal-content"><ContentRenderer content={ornament.content} /></div>
                        <div className="modal-footnote"><span className="footnote-dot" />Este recuerdo ya forma parte de tu árbol</div>
                    </motion.section>
                </motion.div>
            )}
        </AnimatePresence>
    );
}
