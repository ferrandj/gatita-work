import { describe, expect, it } from 'vitest';
import { loadRepoContent } from '../test/content';
import { courseExercises, getSubjects } from '../content';
import { buildDefs } from './achievements';
import { emptyData } from './progress';

describe('succès', () => {
  loadRepoContent();
  const { defs } = buildDefs(emptyData());

  it('has unique ids and a medal for every tier', () => {
    expect(new Set(defs.map((d) => d.id)).size).toBe(defs.length);
    for (const d of defs) expect(d.title.length, d.id).toBeGreaterThan(3);
  });

  it('gives its own medals to every subject, course and devoir of the content', () => {
    for (const s of getSubjects()) {
      expect(defs.some((d) => d.family === `s-${s.id}`), s.id).toBe(true);
      for (const c of s.courses) {
        if (!courseExercises(c).length) continue;
        const tiers = defs.filter((d) => d.family === `c-${c.id}`);
        expect(tiers.length, c.id).toBeGreaterThan(1);
        expect(tiers[tiers.length - 1].n, c.id).toBe(courseExercises(c).length);
        for (const ch of c.chapters) if (/^devoir/i.test(ch.title)) expect(defs.some((d) => d.family === `dv-${ch.id}`), ch.id).toBe(true);
      }
    }
  });

  it('starts with nothing unlocked', () => {
    expect(defs.filter((d) => d.met)).toEqual([]);
  });
});
