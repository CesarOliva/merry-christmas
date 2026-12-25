import { act, render, waitFor } from '@testing-library/react';
import { describe, expect, it, vi } from 'vitest';
import { createElement } from 'react';
import { generateOrnamentPositions } from '../utils/generateOrnamentPositions';
import { resolveAssetUrl } from '../utils/resolveAssetUrl';
import { validateConfig } from '../utils/validateConfig';
import { useExperienceStore } from '../stores/experienceStore';
import { experience } from '../config/experience';
import { ContentRenderer } from '../components/ui/ContentRenderer';

describe('generateOrnamentPositions', () => {
    it('is deterministic and returns one position per ornament', () => {
        const first = generateOrnamentPositions(experience.ornaments, 41);
        const second = generateOrnamentPositions(experience.ornaments, 41);
        expect(first).toEqual(second);
        expect(Object.keys(first)).toHaveLength(experience.ornaments.length);
    });

    it('preserves explicit positions', () => {
        const config = [{ ...experience.ornaments[0], position: [9, 8, 7] as [number, number, number] }];
        expect(generateOrnamentPositions(config, 1)[config[0].id]).toEqual([9, 8, 7]);
    });
});

describe('experience session', () => {
    it('counts a repeated opening once, celebrates after returning from the final one, and resets', () => {
        const store = useExperienceStore.getState();
        store.reset();
        store.open('one');
        store.present(1);
        expect(useExperienceStore.getState().openedIds).toEqual(['one']);
        useExperienceStore.getState().close();
        useExperienceStore.getState().finishReturn(1);
        expect(useExperienceStore.getState().phase).toBe('celebration');
        useExperienceStore.getState().finishCelebration();
        useExperienceStore.getState().open('one');
        useExperienceStore.getState().present(1);
        expect(useExperienceStore.getState().openedIds).toEqual(['one']);
        useExperienceStore.getState().reset();
        expect(useExperienceStore.getState().openedIds).toEqual([]);
        expect(useExperienceStore.getState().celebrationShown).toBe(false);
    });
});

describe('validateConfig', () => {
    it('accepts the sample config and reports duplicate IDs', () => {
        expect(validateConfig(experience)).toEqual([]);
        expect(validateConfig({ ...experience, ornaments: [experience.ornaments[0], experience.ornaments[0]] })).toContain('ID de esfera duplicado: o01');
    });
});

describe('resolveAssetUrl', () => {
    it('resolves public assets under a project-site base path', () => {
        const base = document.createElement('base');
        base.href = '/Navidad/';
        document.head.append(base);

        expect(resolveAssetUrl('/assets/images/familia.webp')).toBe(`${window.location.origin}/Navidad/assets/images/familia.webp`);

        base.remove();
    });
});

describe('Spotify embed layout', () => {
    it('keeps the generated iframe inside the full-width responsive wrapper', async () => {
        vi.stubGlobal('matchMedia', vi.fn(() => ({ matches: true })));
        const { container, unmount } = render(
            createElement(ContentRenderer, { content: {
                type: 'music',
                source: 'spotify',
                url: 'https://open.spotify.com/embed/track/2Yr4uOmBLMepYXQbhOVNTO',
                fallbackSrc: '/assets/audio/a-vos.mp3',
                title: 'A vos',
            } }),
        );
        const wrapper = container.querySelector<HTMLElement>('.spotify-player-frame');
        expect(wrapper).not.toBeNull();
        Object.defineProperty(wrapper, 'getBoundingClientRect', {
            value: () => ({ x: 0, y: 0, width: 280, height: 352, top: 0, right: 280, bottom: 352, left: 0, toJSON: () => ({}) }),
        });
        await waitFor(() => expect(window.onSpotifyIframeApiReady).toBeTypeOf('function'));

        let onReady: (() => void) | undefined;
        act(() => {
            window.onSpotifyIframeApiReady?.({
                createController: (host, options, callback) => {
                    expect(options.width).toBe(280);
                    expect(options.height).toBe(352);
                    const iframe = document.createElement('iframe');
                    iframe.style.width = `${options.width}px`;
                    iframe.style.height = `${options.height}px`;
                    host.replaceWith(iframe);
                    callback({
                        addListener: (_event, listener) => { onReady = listener; },
                        destroy: () => undefined,
                    });
                },
            });
        });
        await waitFor(() => expect(onReady).toBeTypeOf('function'));
        act(() => onReady?.());

        await waitFor(() => expect(container.querySelector('.spotify-player-frame > iframe')).not.toBeNull());
        expect(container.querySelector('.spotify-iframe')?.getAttribute('title')).toBe('Escuchar A vos en Spotify');
        const iframe = container.querySelector<HTMLIFrameElement>('.spotify-iframe');
        expect(iframe?.getAttribute('width')).toBe('100%');
        expect(iframe?.style.width).toBe('100%');
        expect(container.querySelector('.spotify-player-frame')?.classList.contains('is-failed')).toBe(false);
        unmount();
        vi.unstubAllGlobals();
    });
});
