import { describe, expect, it } from 'vitest';
import {
  childTint,
  contrast,
  controlPairs,
  mix,
  palettes,
  surfaceSteps,
  textPairs,
  type,
} from './index';

describe.each(['light', 'dark'] as const)('%s palette', (scheme) => {
  const p = palettes[scheme];

  it.each(textPairs)('%s on %s reaches 4.5:1', (fg, bg) => {
    expect(contrast(p[fg] as string, p[bg] as string)).toBeGreaterThanOrEqual(4.5);
  });

  it.each(controlPairs)('%s on %s reaches 3:1 as a control', (fg, bg) => {
    expect(contrast(p[fg] as string, p[bg] as string)).toBeGreaterThanOrEqual(3);
  });

  it.each(surfaceSteps)('the card %s shows against %s at %s:1', (a, b, min) => {
    expect(contrast(p[a] as string, p[b] as string)).toBeGreaterThanOrEqual(min);
  });

  it('every child colour reads on the surface', () => {
    for (const c of p.children) expect(contrast(c, p.surface)).toBeGreaterThanOrEqual(4.5);
  });

  it('white reads on the filled danger button', () => {
    expect(contrast('#ffffff', p.danger)).toBeGreaterThanOrEqual(4.5);
  });
});

describe('type roles', () => {
  it('never goes above 28px', () => {
    for (const r of Object.values(type)) expect(r.fontSize).toBeLessThanOrEqual(28);
  });

  it('headings outweigh task titles', () => {
    expect(Number(type.title3.fontWeight)).toBeGreaterThan(Number(type.bodyStrong.fontWeight));
  });

  it('section titles outweigh labels and buttons', () => {
    expect(Number(type.title3.fontWeight)).toBeGreaterThan(Number(type.label.fontWeight));
  });
});

describe('childTint', () => {
  it('mixes toward the surface', () => {
    expect(childTint('#000000', '#ffffff', 0.15)).toBe('#d9d9d9');
  });
});

describe('mix', () => {
  it('blends like CSS color-mix in sRGB', () => {
    expect(mix('#ffffff', '#000000', 0.5)).toBe('#808080');
    expect(mix('#c7354f', '#c4d2e0', 1)).toBe('#c7354f');
    expect(mix('#c7354f', '#c4d2e0', 0)).toBe('#c4d2e0');
  });
});
