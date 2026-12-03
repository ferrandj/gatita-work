/**
 * Accounting exercises: journal entries ("écritures"), amounts to compute, items to classify.
 * No grading by eye: the learner's entry is compared with the solution account by account, amount by amount.
 */

/** "35 000", "35 000,50 €", "-1 500", "1.200,5", "12%" → number (NaN if unreadable). */
export function parseAmount(s: string): number {
  let t = (s || '').replace(/[\s  €]/g, '').replace(/[−–]/g, '-');
  if (!t) return NaN;
  const pct = t.endsWith('%');
  if (pct) t = t.slice(0, -1);
  if (/,/.test(t)) t = t.replace(/\./g, '').replace(',', '.');
  else if (/^-?\d{1,3}(\.\d{3})+$/.test(t)) t = t.replace(/\./g, '');
  if (!/^-?\d+(\.\d+)?$/.test(t)) return NaN;
  const n = Number(t);
  return pct ? n / 100 : n;
}

/** 35000 → "35 000", 0.5 → "0,50" */
export function fmtAmount(n: number): string {
  const r = Math.round(n * 100) / 100;
  return r.toLocaleString('fr-FR', { minimumFractionDigits: Number.isInteger(r) ? 0 : 2, maximumFractionDigits: 2 }).replace(/[\u00a0\u202f]/g, ' ');
}

/**
 * Account numbers are compared without their final zeros: software often pads them to 6 digits (512000 = 512) and a
 * final 0 marks a grouping account (5310 = 531, 530 = 53). At least 2 digits are kept.
 */
export function normAccount(a: string): string {
  let s = (a || '').replace(/\D/g, '');
  while (s.length > 2 && s.endsWith('0')) s = s.slice(0, -1);
  return s;
}

export interface EntryLine {
  /** accepted account numbers, e.g. ["531", "53"]; the first one is shown in the correction */
  comptes: string[];
  libelle: string;
  debit: number;
  credit: number;
}
export interface Article { label: string; lines: EntryLine[] }

/** One line typed by the learner. */
export interface MyLine { compte: string; debit: string; credit: string }

/** Parses a solution: "# label" starts an article, then "compte(s) | libellé | débit | crédit". */
export function parseArticles(src: string): { articles: Article[]; error?: string } {
  const articles: Article[] = [];
  for (const raw of src.split('\n')) {
    const l = raw.trim();
    if (!l) continue;
    if (l.startsWith('#')) { articles.push({ label: l.replace(/^#+\s*/, ''), lines: [] }); continue; }
    const cells = l.split('|').map((c) => c.trim());
    if (cells.length < 4) return { articles, error: `ligne « ${l} » : il faut « compte | libellé | débit | crédit »` };
    const comptes = cells[0].split('/').map((c) => c.trim()).filter(Boolean);
    if (!comptes.length || comptes.some((c) => !/^\d{2,8}$/.test(c))) return { articles, error: `ligne « ${l} » : numéro de compte invalide` };
    const debit = cells[2] ? parseAmount(cells[2]) : 0, credit = cells[3] ? parseAmount(cells[3]) : 0;
    if (Number.isNaN(debit) || Number.isNaN(credit) || (!debit && !credit) || (debit && credit)) return { articles, error: `ligne « ${l} » : un montant au débit OU au crédit` };
    if (!articles.length) articles.push({ label: '', lines: [] });
    articles[articles.length - 1].lines.push({ comptes, libelle: cells[1], debit, credit });
  }
  if (!articles.length) return { articles, error: 'aucune ligne d’écriture' };
  for (const a of articles) {
    if (!a.lines.length) return { articles, error: `écriture « ${a.label} » vide` };
    const d = a.lines.reduce((s, x) => s + x.debit, 0), c = a.lines.reduce((s, x) => s + x.credit, 0);
    if (Math.abs(d - c) > 0.005) return { articles, error: `écriture « ${a.label} » déséquilibrée (débit ${fmtAmount(d)} ≠ crédit ${fmtAmount(c)})` };
  }
  return { articles };
}

const eq = (a: number, b: number): boolean => Math.abs(a - b) < 0.005;

/** Debit and credit totals by account (normalized), for one article. */
type Sums = Map<string, { d: number; c: number }>;
function sums(lines: { compte: string; debit: number; credit: number }[]): Sums {
  const m: Sums = new Map();
  for (const l of lines) {
    const k = l.compte;
    const v = m.get(k) || { d: 0, c: 0 };
    v.d += l.debit; v.c += l.credit;
    m.set(k, v);
  }
  return m;
}

export interface EntryVerdict { ok: boolean; why?: string; /** per learner article: matched a solution article */ articleOk: boolean[] }

/** Compares the learner's articles with the solution (articles in any order, lines in any order inside an article). */
export function gradeEntries(solution: Article[], mine: MyLine[][]): EntryVerdict {
  const typed = mine.map((a) => a.filter((l) => l.compte.trim() || l.debit.trim() || l.credit.trim()));
  const art = typed.filter((a) => a.length);
  const articleOk = mine.map(() => false);
  // 1. each line: an account, and an amount on ONE side
  for (const [i, a] of art.entries()) for (const l of a) {
    if (!normAccount(l.compte)) return { ok: false, why: `Écriture ${i + 1} : une ligne n’a pas de numéro de compte.`, articleOk };
    const d = l.debit.trim() ? parseAmount(l.debit) : 0, c = l.credit.trim() ? parseAmount(l.credit) : 0;
    if (Number.isNaN(d) || Number.isNaN(c)) return { ok: false, why: `Écriture ${i + 1}, compte ${l.compte} : montant illisible.`, articleOk };
    if (!d && !c) return { ok: false, why: `Écriture ${i + 1}, compte ${l.compte} : il manque le montant.`, articleOk };
    if (d && c) return { ok: false, why: `Écriture ${i + 1}, compte ${l.compte} : une ligne va au débit OU au crédit, pas les deux.`, articleOk };
  }
  const num = art.map((a) => a.map((l) => ({ compte: normAccount(l.compte), debit: l.debit.trim() ? parseAmount(l.debit) : 0, credit: l.credit.trim() ? parseAmount(l.credit) : 0 })));
  // 2. partie double
  for (const [i, a] of num.entries()) {
    const d = a.reduce((s, x) => s + x.debit, 0), c = a.reduce((s, x) => s + x.credit, 0);
    if (!eq(d, c)) return { ok: false, why: `Écriture ${i + 1} déséquilibrée : total débit ${fmtAmount(d)} ≠ total crédit ${fmtAmount(c)} (partie double).`, articleOk };
  }
  // 3. map each solution account (and its alternatives) to one key
  const alias = new Map<string, string>();
  for (const a of solution) for (const l of a.lines) for (const c of l.comptes) alias.set(normAccount(c), normAccount(l.comptes[0]));
  const key = (c: string): string => alias.get(c) || c;
  const want = solution.map((a) => sums(a.lines.map((l) => ({ compte: normAccount(l.comptes[0]), debit: l.debit, credit: l.credit }))));
  const got = num.map((a) => sums(a.map((l) => ({ ...l, compte: key(l.compte) }))));
  const same = (x: Sums, y: Sums): boolean => x.size === y.size && [...x].every(([k, v]) => { const w = y.get(k); return !!w && eq(v.d - v.c, w.d - w.c); });
  // 4. articles matched in any order
  const used = new Set<number>();
  const gotIdx = mine.map((a, i) => (a.some((l) => l.compte.trim() || l.debit.trim() || l.credit.trim()) ? i : -1)).filter((i) => i >= 0);
  got.forEach((g, gi) => {
    const wi = want.findIndex((w, k) => !used.has(k) && same(g, w));
    if (wi >= 0) { used.add(wi); articleOk[gotIdx[gi]] = true; }
  });
  if (used.size === want.length && got.length === want.length) return { ok: true, articleOk };
  // 5. explain: compare everything together
  const all = (xs: Sums[]): Sums => { const m: Sums = new Map(); for (const x of xs) for (const [k, v] of x) { const w = m.get(k) || { d: 0, c: 0 }; w.d += v.d; w.c += v.c; m.set(k, w); } return m; };
  const W = all(want), G = all(got);
  const missing = [...W.keys()].filter((k) => !G.has(k));
  const extra = [...G.keys()].filter((k) => !W.has(k));
  if (extra.length) return { ok: false, why: `Le compte ${extra.join(', ')} ne fait pas partie de la correction.` + (missing.length ? ` Il manque un compte (par ex. le ${missing[0]}…).` : ''), articleOk };
  if (missing.length) return { ok: false, why: `Il manque ${missing.length > 1 ? 'des comptes' : 'un compte'} : réfléchis à ce que l’opération touche encore (emploi ? ressource ?).`
    + (got.length < want.length ? ` Il faut ${want.length} écritures (par ex. la facture d’un côté, le règlement de l’autre).` : ''), articleOk };
  for (const [k, v] of W) {
    const g = G.get(k)!;
    if (!eq(v.d, g.d) || !eq(v.c, g.c)) {
      const side = (x: { d: number; c: number }): string => (x.d >= x.c ? 'débit' : 'crédit');
      if (side(v) !== side(g) && !eq(v.d - v.c, 0)) return { ok: false, why: `Le compte ${k} n’est pas du bon côté (débit / crédit).`, articleOk };
      return { ok: false, why: `Les bons comptes sont là, mais le montant du compte ${k} n’est pas le bon.`, articleOk };
    }
  }
  if (got.length !== want.length) {
    return { ok: false, why: want.length > got.length
      ? `Les montants sont justes, mais il faut ${want.length} écritures (par ex. la facture d’un côté, le règlement de l’autre).`
      : `Les montants sont justes, mais il faut ${want.length === 1 ? 'une seule écriture' : want.length + ' écritures'}.`, articleOk };
  }
  return { ok: false, why: 'Les comptes et les montants sont justes au total, mais ils ne sont pas répartis dans les bonnes écritures.', articleOk };
}

/** "Capital = 60 000 €" → field. The value may end with € or %; "±5" after it gives a tolerance. */
export interface CalcField { label: string; value: number; unit: string; tol: number }
export function parseFields(src: string): { fields: CalcField[]; error?: string } {
  const fields: CalcField[] = [];
  for (const raw of src.split('\n')) {
    const l = raw.replace(/^\s*[-*]\s+/, '').trim();
    if (!l) continue;
    const i = l.lastIndexOf('=');
    if (i < 1) return { fields, error: `ligne « ${l} » : il faut « libellé = valeur »` };
    let v = l.slice(i + 1).trim();
    let tol = 0.005;
    const t = /\s*±\s*([\d,.\s]+)$/.exec(v);
    if (t) { tol = parseAmount(t[1]); v = v.slice(0, t.index).trim(); }
    const unit = /%$/.test(v) ? '%' : /k€$/i.test(v) ? 'K€' : /€$/.test(v) ? '€' : '';
    const value = parseAmount(v.replace(/(%|k€|€)$/i, ''));
    if (Number.isNaN(value)) return { fields, error: `ligne « ${l} » : valeur illisible` };
    fields.push({ label: l.slice(0, i).trim(), value, unit, tol });
  }
  if (!fields.length) return { fields, error: 'aucune réponse « libellé = valeur »' };
  return { fields };
}

/** The learner may write "12 500", "12500 €", "-200", "12,5%"… */
export function gradeField(f: CalcField, typed: string): boolean {
  const n = parseAmount(typed.trim().replace(/\s*(%|k€|€|k)$/i, ''));
  return !Number.isNaN(n) && Math.abs(n - f.value) <= f.tol;
}

/** "Fonds commercial = Actif" lines → items with the index of their category. */
export function parseItems(src: string, categories: string[]): { items: { label: string; cat: number }[]; error?: string } {
  const items: { label: string; cat: number }[] = [];
  const low = categories.map((c) => c.toLowerCase());
  for (const raw of src.split('\n')) {
    const l = raw.replace(/^\s*[-*]\s+/, '').trim();
    if (!l) continue;
    const i = l.lastIndexOf('=');
    if (i < 1) return { items, error: `ligne « ${l} » : il faut « élément = catégorie »` };
    const cat = low.indexOf(l.slice(i + 1).trim().toLowerCase());
    if (cat < 0) return { items, error: `ligne « ${l} » : catégorie inconnue (catégories : ${categories.join(', ')})` };
    items.push({ label: l.slice(0, i).trim(), cat });
  }
  if (items.length < 2) return { items, error: 'il faut au moins 2 éléments à classer' };
  return { items };
}

/** The list of accounts ("101 | Capital"), used to show the name of the account typed. */
export function parseAccounts(src: string): Record<string, string> {
  const out: Record<string, string> = {};
  for (const raw of src.split('\n')) {
    const m = /^\s*(\d{2,8})\s*[|:.\-–]?\s+(.+?)\s*$/.exec(raw);
    if (m) out[m[1]] = m[2].replace(/^\|\s*/, '');
  }
  return out;
}

/** Name of an account: exact number, else its parent accounts (6061 → 606 …). */
export function accountName(plan: Record<string, string>, n: string): string {
  const d = (n || '').replace(/\D/g, '');
  if (!d) return '';
  if (plan[d]) return plan[d];
  const z = normAccount(d);
  if (plan[z]) return plan[z];
  for (let k = z.length - 1; k >= 2; k--) if (plan[z.slice(0, k)]) return plan[z.slice(0, k)] + ' (subdivision)';
  return '';
}
