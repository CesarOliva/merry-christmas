import { create } from 'zustand';
import type { ExperiencePhase } from '../types/experience';

interface ExperienceState {
    openedIds: string[];
    selectedId: string | null;
    phase: ExperiencePhase;
    celebrationShown: boolean;
    open: (id: string) => void;
    present: (total: number) => void;
    close: () => void;
    finishReturn: (total: number) => void;
    finishCelebration: () => void;
    reset: () => void;
}

export const useExperienceStore = create<ExperienceState>((set) => ({
    openedIds: [],
    selectedId: null,
    phase: 'idle',
    celebrationShown: false,
    open: (id) => set((state) => state.phase === 'idle' ? { selectedId: id, phase: 'focusing' } : state),
    present: (total) => set((state) => ({
        phase: 'modal',
        openedIds: total > 0 && state.selectedId && !state.openedIds.includes(state.selectedId)
            ? [...state.openedIds, state.selectedId]
            : state.openedIds,
    })),
    close: () => set({ phase: 'returning', selectedId: null }),
    finishReturn: (total) => set((state) => {
        const complete = total > 0 && new Set(state.openedIds).size >= total && !state.celebrationShown;
        return { phase: complete ? 'celebration' : 'idle', celebrationShown: state.celebrationShown || complete };
    }),
    finishCelebration: () => set({ phase: 'idle' }),
    reset: () => set({ openedIds: [], selectedId: null, phase: 'idle', celebrationShown: false }),
}));
