/**
 * Checks that every quoted anchor really is on the page it points to. Needs the course PDFs, which are never committed:
 *   GATITA_PDF_SI_C1=/chemin/cours1.pdf GATITA_PDF_SI_C2=/chemin/cours2.pdf npx vitest run src/content/anchors.test.ts --environment node
 * (GATITA_PDF alone is read as the PDF of si-c1; another PDF of a course, e.g. "doc-ap: compta-c1-ap", is
 * GATITA_PDF_COMPTA_C1_AP.) Courses without a PDF given are skipped.
 */
import { describe, expect, it } from 'vitest';
import { existsSync, readFileSync } from 'node:fs';
import { allLessons, allExercises, locate, pdfOf } from './index';
import { loadRepoContent } from '../test/content';
import { findAnchor } from '../lib/pdfmatch';
import type { Ref } from './types';

const pdfFor = (course: string): string | undefined =>
  process.env['GATITA_PDF_' + course.toUpperCase().replace(/-/g, '_')] || (course === 'si-c1' ? process.env.GATITA_PDF : undefined);
const any = Object.keys(process.env).some((k) => k.startsWith('GATITA_PDF'));

describe.skipIf(!any)('anchors in the course PDFs', () => {
  loadRepoContent();
  const refs: { id: string; pdf: string; ref: Ref }[] = [];
  for (const l of allLessons()) l.steps.forEach((s, i) => { if (s.kind === 'learn') for (const r of [s.ref, ...(s.see || [])]) refs.push({ id: `${l.id}#${i}`, pdf: pdfOf(locate(l.id)!.course.id, r), ref: r }); });
  for (const e of allExercises()) for (const r of [e.ref, ...(e.see || [])]) refs.push({ id: e.id, pdf: pdfOf(locate(e.id)!.course.id, r), ref: r });

  it('finds every anchor on its page', async () => {
    const pdfjs = await import('pdfjs-dist/legacy/build/pdf.mjs');
    const docs = new Map<string, Awaited<ReturnType<typeof pdfjs.getDocument>['promise']>>();
    const cache = new Map<string, { str: string }[]>();
    const missing: string[] = [];
    let checked = 0;
    for (const { id, pdf, ref } of refs) {
      const path = pdfFor(pdf);
      if (!ref.anchor || !path || !existsSync(path)) continue;
      if (!docs.has(pdf)) docs.set(pdf, await pdfjs.getDocument({ data: new Uint8Array(readFileSync(path)) }).promise);
      const key = pdf + ':' + ref.page;
      if (!cache.has(key)) {
        const page = await docs.get(pdf)!.getPage(ref.page);
        const tc = await page.getTextContent();
        cache.set(key, tc.items.filter((it) => 'str' in it) as { str: string }[]);
      }
      checked++;
      if (!findAnchor(cache.get(key)!, ref.anchor).length) missing.push(`${id} p.${ref.page}: ${ref.anchor}`);
    }
    expect(missing).toEqual([]);
    expect(checked).toBeGreaterThan(0);
  }, 300000);
});
