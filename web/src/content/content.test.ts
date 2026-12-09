import { describe, expect, it } from 'vitest';
import { allExercises, allLessons, getSubjects, locate } from './index';
import { loadRepoContent } from '../test/content';
import { grade, openDb, runScript } from '../lib/sqlrun';
import type { CalculEx, EcritureEx, FormuleEx, SqlEx } from './types';
import { fmtAmount, gradeEntries, gradeField, parseAccounts } from '../lib/compta';
import { getAccounts } from './index';
import { getSheet } from './index';
import { gradeFormula, isErr, targetsOf } from '../lib/tableur';

describe('course content', () => {
  const content = loadRepoContent();

  it('reads every content file without error', () => {
    expect(content.errors).toEqual([]);
  });

  const exs = allExercises();

  it('has unique ids', () => {
    const ids = [...exs.map((e) => e.id), ...allLessons().map((l) => l.id)];
    expect(new Set(ids).size).toBe(ids.length);
  });

  it('points every explanation and exercise to a page of the course', () => {
    // a training course without PDF (« pdf: aucun ») has no page to point to
    const hasPdf = (id: string): boolean => !!locate(id)?.course.pdf;
    for (const l of allLessons()) for (const s of l.steps) {
      if (!hasPdf(l.id)) continue;
      const ref = s.kind === 'learn' ? s.ref : s.ex.ref;
      expect(ref.page, l.id).toBeGreaterThan(0);
      expect(ref.page, l.id).toBeLessThanOrEqual(400);
      expect(ref.section.length, l.id).toBeGreaterThan(3);
    }
    for (const e of exs) if (hasPdf(e.id)) expect(e.ref.page, e.id).toBeGreaterThan(0);
  });

  it('has consistent multiple choice, fill and order exercises', () => {
    for (const e of exs) {
      if (e.type === 'qcm') {
        const a = Array.isArray(e.answer) ? e.answer : [e.answer];
        for (const i of a) expect(i, e.id).toBeLessThan(e.choices.length);
      }
      if (e.type === 'fill') {
        expect((e.text.match(/\{\d+\}/g) || []).length, e.id).toBe(e.answer.length);
        for (const w of e.answer) expect(e.bank, e.id).toContain(w);
      }
      if (e.type === 'order') expect(e.tokens.length, e.id).toBeGreaterThan(2);
    }
  });

  const sqlEx = exs.filter((e): e is SqlEx => e.type === 'sql');
  it.each(sqlEx.map((e) => [e.id, e] as const))('solution of %s runs and is graded right', async (_id, e) => {
    const db = await openDb(e.db);
    const r = runScript(db, e.solution);
    db.close();
    expect(r.ok ? 'ok' : r.error).toBe('ok');
    if (r.ok && !e.check) expect(r.table?.rows.length, e.id + ' returns no row').toBeGreaterThan(0);
    const g = await grade(e, e.solution);
    expect(g.verdict.ok).toBe(true);
  });

  const fxEx = exs.filter((e): e is FormuleEx => e.type === 'formule');
  it.each(fxEx.map((e) => [e.id, e] as const))('formula of %s computes in its sheet and grades itself right', (_id, e) => {
    const file = getSheet(e.feuille);
    expect(file, e.feuille).toBeTruthy();
    const g = gradeFormula(file!, e.onglet, e.cellule, e.recopie, e.solution, e.solution, e.essais);
    expect(g.why ?? 'ok').toBe('ok');
    expect(g.checks.length).toBe(targetsOf(e.cellule, e.recopie).length * (1 + (e.essais ? e.essais.trim().split('\n').length : 0)));
    // the expected result is a real value, not an error caused by a mistake in the content (unless an error is the point)
    const bad = g.checks.filter((c) => isErr(c.want) && ['#NOM?', '#REF!', '#VALEUR!'].includes(c.want.code));
    expect(bad.map((c) => `${c.cell} ${c.want}`)).toEqual([]);
  });

  it('lists the SQL chapter with lessons', () => {
    const c1 = getSubjects()[0].courses[0];
    expect(c1.chapters.find((c) => c.num === 4)?.lessons.length).toBeGreaterThan(10);
  });

  const jr = exs.filter((e): e is EcritureEx => e.type === 'ecriture');
  it.each(jr.map((e) => [e.id, e] as const))('journal entry %s grades its own solution right, and a wrong one wrong', (_id, e) => {
    const mine = e.articles.map((a) => a.lines.map((l) => ({ compte: l.comptes[0], debit: l.debit ? fmtAmount(l.debit) : '', credit: l.credit ? fmtAmount(l.credit) : '' })));
    expect(gradeEntries(e.articles, mine).ok).toBe(true);
    // the alternative account numbers are accepted too
    const alt = e.articles.map((a) => a.lines.map((l) => ({ compte: l.comptes[l.comptes.length - 1], debit: l.debit ? String(l.debit) : '', credit: l.credit ? String(l.credit) : '' })));
    expect(gradeEntries(e.articles, alt).ok).toBe(true);
    // debit and credit swapped: wrong
    const swapped = e.articles.map((a) => a.lines.map((l) => ({ compte: l.comptes[0], debit: l.credit ? String(l.credit) : '', credit: l.debit ? String(l.debit) : '' })));
    expect(gradeEntries(e.articles, swapped).ok).toBe(false);
    // every account of the solution has a name in the list of accounts
    for (const a of e.articles) for (const l of a.lines) expect(getAccounts()[l.comptes[0]] || l.libelle, `${e.id} ${l.comptes[0]}`).toBeTruthy();
  });

  const calc = exs.filter((e): e is CalculEx => e.type === 'calcul');
  it.each(calc.map((e) => [e.id, e] as const))('amounts of %s are accepted when typed the French way', (_id, e) => {
    for (const f of e.fields) {
      expect(gradeField(f, fmtAmount(f.value) + (f.unit ? ' ' + f.unit : '')), `${e.id} ${f.label}`).toBe(true);
      expect(gradeField(f, String(f.value + 1)), `${e.id} ${f.label}`).toBe(false);
    }
  });

  it('knows the accounts used by the accounting course', () => {
    expect(Object.keys(getAccounts()).length).toBeGreaterThan(200);
    expect(parseAccounts('101 | Capital')['101']).toBe('Capital');
  });
});
