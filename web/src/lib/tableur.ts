/**
 * A small spreadsheet engine, French Excel style, to run and grade the formulas typed in the exercises.
 *
 * - formulas: =SOMME(A1:A3;B$2)*10% , "texte"&A1 , SI(…;…;…) , arguments separated by « ; », decimals with « , » or « . »
 * - references: A1, $A$1, A$1, $A1, ranges A1:B5, whole columns B:B, other sheets Feuil2!A1, 'Mon onglet'!A1:B2,
 *   named ranges (and 'Classeur.xlsx'!Nom, the workbook part is ignored)
 * - copying a formula (« recopie ») = evaluating it with an offset: relative parts move, $ parts stay
 * - errors: #N/A #DIV/0! #NOM? #VALEUR! #REF! #NOMBRE! #NUL!
 */

// ---- values -----------------------------------------------------------------------------------------------------

export class XErr { constructor(public code: string) {} toString(): string { return this.code; } }
export type Scalar = number | string | boolean | null | XErr;
export interface Area { kind: 'area'; sheet: string; r1: number; c1: number; r2: number; c2: number }
type Val = Scalar | Area;

export const NA = (): XErr => new XErr('#N/A');
const VALUE = (): XErr => new XErr('#VALEUR!');
const REF = (): XErr => new XErr('#REF!');
const DIV0 = (): XErr => new XErr('#DIV/0!');
const NAME = (): XErr => new XErr('#NOM?');
const NUM = (): XErr => new XErr('#NOMBRE!');
export const isErr = (v: unknown): v is XErr => v instanceof XErr;
const isArea = (v: unknown): v is Area => !!v && typeof v === 'object' && (v as Area).kind === 'area';

export type Format = 'eur' | 'pct' | 'date' | 'datetime' | 'time' | null;

export interface Cell { raw: string; value: Scalar; formula?: Node; format: Format; decimals?: number }

// ---- addresses --------------------------------------------------------------------------------------------------

export const colNum = (letters: string): number => [...letters.toUpperCase()].reduce((n, ch) => n * 26 + ch.charCodeAt(0) - 64, 0);
export const colName = (n: number): string => { let s = ''; while (n > 0) { const m = (n - 1) % 26; s = String.fromCharCode(65 + m) + s; n = Math.floor((n - 1) / 26); } return s; };
export const addr = (r: number, c: number): string => colName(c) + r;
export function parseAddr(a: string): { r: number; c: number } | null {
  const m = /^\$?([A-Za-z]{1,3})\$?(\d+)$/.exec(a.trim());
  return m ? { r: Number(m[2]), c: colNum(m[1]) } : null;
}
export function parseArea(a: string): { r1: number; c1: number; r2: number; c2: number } | null {
  const [x, y = x] = a.split(':');
  const p = parseAddr(x), q = parseAddr(y);
  if (!p || !q) return null;
  return { r1: Math.min(p.r, q.r), c1: Math.min(p.c, q.c), r2: Math.max(p.r, q.r), c2: Math.max(p.c, q.c) };
}

// ---- dates (Excel 1900 system: 1 = 01/01/1900) ------------------------------------------------------------------

const DAY = 864e5;
const EPOCH = Date.UTC(1899, 11, 30);
/** Excel counts a 29/02/1900 that never existed: before 01/03/1900 its numbers are one less. */
export function toSerial(y: number, m: number, d: number, h = 0, mi = 0, s = 0): number {
  let n = (Date.UTC(y, m - 1, d) - EPOCH) / DAY;
  if (n < 61) n -= 1;
  return n + (h * 3600 + mi * 60 + s) / 86400;
}
export function fromSerial(n: number): { y: number; m: number; d: number; h: number; mi: number; s: number; wd: number } {
  const days = Math.floor(n + 1e-9);
  const t = new Date(EPOCH + (days < 60 ? days + 1 : days) * DAY);
  let secs = Math.round((n - days) * 86400);
  if (secs >= 86400) secs = 86399;
  return { y: t.getUTCFullYear(), m: t.getUTCMonth() + 1, d: t.getUTCDate(), h: Math.floor(secs / 3600), mi: Math.floor(secs / 60) % 60, s: secs % 60, wd: t.getUTCDay() };
}

// ---- reading what is typed in a cell ----------------------------------------------------------------------------

const NUM_RE = /^[-+]?(\d{1,3}([  \s]\d{3})+|\d+)?([.,]\d+)?$/;
const toNumber = (s: string): number => Number(s.replace(/[  \s]/g, '').replace(',', '.'));

/** Parses a constant as typed in a cell ("12,5", "20%", "499,00 €", "01/07/2012", "VRAI", "texte"). */
export function parseConstant(input: string): { value: Scalar; format: Format; decimals?: number } {
  const s = input.trim();
  if (s === '') return { value: null, format: null };
  if (s.startsWith("'")) return { value: s.slice(1), format: null };
  const up = s.toUpperCase();
  if (up === 'VRAI') return { value: true, format: null };
  if (up === 'FAUX') return { value: false, format: null };
  if (/^#(N\/A|DIV\/0!|NOM\?|VALEUR!|REF!|NOMBRE!|NUL!)$/.test(up)) return { value: new XErr(up), format: null };
  let m: RegExpExecArray | null;
  if ((m = /^(.*?)\s*€$/.exec(s)) && NUM_RE.test(m[1]) && /\d/.test(m[1])) return { value: toNumber(m[1]), format: 'eur' };
  if ((m = /^(.*?)\s*%$/.exec(s)) && NUM_RE.test(m[1]) && /\d/.test(m[1])) {
    const dec = (m[1].split(/[.,]/)[1] || '').length;
    return { value: toNumber(m[1]) / 100, format: 'pct', decimals: dec };
  }
  if ((m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})(?:\s+(\d{1,2}):(\d{2})(?::(\d{2}))?)?$/.exec(s))) {
    const v = toSerial(+m[3], +m[2], +m[1], +(m[4] || 0), +(m[5] || 0), +(m[6] || 0));
    return { value: v, format: m[4] ? 'datetime' : 'date' };
  }
  if ((m = /^(\d{1,2}):(\d{2})(?::(\d{2}))?$/.exec(s))) return { value: (+m[1] * 3600 + +m[2] * 60 + +(m[3] || 0)) / 86400, format: 'time' };
  if (NUM_RE.test(s) && /\d/.test(s)) return { value: toNumber(s), format: null };
  return { value: s, format: null };
}

// ---- formulas: tokens and syntax tree ---------------------------------------------------------------------------

type Tok =
  | { t: 'num'; v: number } | { t: 'str'; v: string } | { t: 'err'; v: string }
  | { t: 'ref'; sheet?: string; v: string } | { t: 'col'; sheet?: string; v: string } | { t: 'id'; sheet?: string; v: string }
  | { t: 'op'; v: string };

export class FormulaError extends Error {}

function tokenize(src: string): Tok[] {
  const s = src.replace(/^\s*=/, '').replace(/[“”«»]/g, '"').replace(/\u00a0/g, ' ');
  const out: Tok[] = [];
  let i = 0;
  const idChar = /[\p{L}\p{N}_.\\]/u;
  while (i < s.length) {
    const c = s[i];
    if (/\s/.test(c)) { i++; continue; }
    if (c === '"') {
      let j = i + 1, v = '';
      for (;;) {
        if (j >= s.length) throw new FormulaError('Guillemet non fermé');
        if (s[j] === '"' && s[j + 1] === '"') { v += '"'; j += 2; continue; }
        if (s[j] === '"') break;
        v += s[j++];
      }
      out.push({ t: 'str', v }); i = j + 1; continue;
    }
    if (c === '#') {
      const m = /^#(N\/A|DIV\/0!|NOM\?|VALEUR!|REF!|NOMBRE!|NUL!)/i.exec(s.slice(i));
      if (!m) throw new FormulaError('Caractère # inattendu');
      out.push({ t: 'err', v: m[0].toUpperCase() }); i += m[0].length; continue;
    }
    // sheet prefix: 'Name with spaces'!  or  Name!
    let sheet: string | undefined;
    if (c === "'") {
      const j = s.indexOf("'!", i + 1);
      if (j < 0) throw new FormulaError('Apostrophe non fermée');
      sheet = s.slice(i + 1, j); i = j + 2;
    } else {
      const m = /^([\p{L}_][\p{L}\p{N}_ .]*?)!/u.exec(s.slice(i));
      if (m && !/^\d/.test(m[1])) { sheet = m[1]; i += m[0].length; }
    }
    if (sheet !== undefined) {
      // workbook part ("Données AKI.xlsm") is ignored: the sheet is what follows, or a name
      sheet = sheet.replace(/^\[.*?\]/, '');
      while (i < s.length && s[i] === ' ') i++;
    }
    const rest = s.slice(i);
    let m: RegExpExecArray | null;
    if ((m = /^\$?[A-Za-z]{1,3}\$?\d+(?![\p{L}\p{N}_(.])/u.exec(rest))) { out.push({ t: 'ref', sheet, v: m[0] }); i += m[0].length; continue; }
    if ((m = /^\$?[A-Za-z]{1,3}\s*:\s*\$?[A-Za-z]{1,3}(?![\p{L}\p{N}_(]|\$?\d)/u.exec(rest))) { out.push({ t: 'col', sheet, v: m[0].replace(/\s/g, '') }); i += m[0].length; continue; }
    if (sheet === undefined && (m = /^\d+([.,]\d+)?([eE][-+]?\d+)?/.exec(rest))) {
      out.push({ t: 'num', v: Number(m[0].replace(',', '.')) }); i += m[0].length; continue;
    }
    if (idChar.test(rest[0] || '') && !/^\d/.test(rest)) {
      let j = 0;
      while (j < rest.length && idChar.test(rest[j])) j++;
      out.push({ t: 'id', sheet, v: rest.slice(0, j) }); i += j; continue;
    }
    if (sheet !== undefined) throw new FormulaError('Référence de feuille incomplète');
    const two = s.slice(i, i + 2);
    if (two === '<>' || two === '<=' || two === '>=') { out.push({ t: 'op', v: two }); i += 2; continue; }
    if ('+-*/^&=<>%();:,'.includes(c)) { out.push({ t: 'op', v: c }); i++; continue; }
    throw new FormulaError(`Caractère inattendu « ${c} »`);
  }
  return out;
}

export type Node =
  | { k: 'num'; v: number } | { k: 'str'; v: string } | { k: 'bool'; v: boolean } | { k: 'err'; v: string }
  | { k: 'ref'; sheet?: string; r: number; c: number; ar: boolean; ac: boolean }
  | { k: 'area'; a: Node & { k: 'ref' }; b: Node & { k: 'ref' } }
  | { k: 'cols'; sheet?: string; c1: number; c2: number; a1: boolean; a2: boolean }
  | { k: 'name'; sheet?: string; v: string }
  | { k: 'call'; f: string; args: Node[] }
  | { k: 'un'; op: string; x: Node } | { k: 'pct'; x: Node } | { k: 'bin'; op: string; a: Node; b: Node } | { k: 'missing' };

function refNode(t: { sheet?: string; v: string }): Node & { k: 'ref' } {
  const m = /^(\$?)([A-Za-z]{1,3})(\$?)(\d+)$/.exec(t.v) as RegExpExecArray;
  return { k: 'ref', sheet: t.sheet, ac: !!m[1], c: colNum(m[2]), ar: !!m[3], r: Number(m[4]) };
}

/** Parses a formula (with or without the leading =). Throws FormulaError on a syntax error. */
export function parseFormula(src: string): Node {
  const toks = tokenize(src);
  let p = 0;
  const peek = (): Tok | undefined => toks[p];
  const isOp = (v: string): boolean => { const t = peek(); return !!t && t.t === 'op' && t.v === v; };
  const expect = (v: string): void => { if (!isOp(v)) throw new FormulaError(`« ${v} » attendu`); p++; };
  const PREC: Record<string, number> = { '=': 1, '<>': 1, '<': 1, '>': 1, '<=': 1, '>=': 1, '&': 2, '+': 3, '-': 3, '*': 4, '/': 4, '^': 5 };

  function primary(): Node {
    const t = peek();
    if (!t) throw new FormulaError('Formule incomplète');
    p++;
    switch (t.t) {
      case 'num': return { k: 'num', v: t.v };
      case 'str': return { k: 'str', v: t.v };
      case 'err': return { k: 'err', v: t.v };
      case 'col': {
        const [x, y] = t.v.split(':');
        return { k: 'cols', sheet: t.sheet, a1: x.startsWith('$'), c1: colNum(x.replace('$', '')), a2: y.startsWith('$'), c2: colNum(y.replace('$', '')) };
      }
      case 'ref': {
        const a = refNode(t);
        if (isOp(':')) {
          p++;
          const u = peek();
          if (!u || u.t !== 'ref') throw new FormulaError('Plage incomplète après « : »');
          p++;
          return { k: 'area', a, b: refNode({ sheet: u.sheet ?? t.sheet, v: u.v }) };
        }
        return a;
      }
      case 'id': {
        const up = t.v.toUpperCase();
        if (isOp('(')) {
          p++;
          const args: Node[] = [];
          if (!isOp(')')) {
            for (;;) {
              if (isOp(';') || isOp(',') || isOp(')')) args.push({ k: 'missing' });
              else args.push(expr(0));
              if (isOp(';') || isOp(',')) { p++; continue; }
              break;
            }
          }
          expect(')');
          return { k: 'call', f: up, args };
        }
        if (t.sheet === undefined && (up === 'VRAI' || up === 'FAUX')) return { k: 'bool', v: up === 'VRAI' };
        return { k: 'name', sheet: t.sheet, v: t.v };
      }
      case 'op':
        if (t.v === '(') { const e = expr(0); expect(')'); return e; }
        if (t.v === '-' || t.v === '+') return { k: 'un', op: t.v, x: postfix(primary()) };
        throw new FormulaError(`« ${t.v} » inattendu`);
    }
  }
  function postfix(n: Node): Node {
    while (isOp('%')) { p++; n = { k: 'pct', x: n }; }
    return n;
  }
  function expr(min: number): Node {
    let left = postfix(primary());
    for (;;) {
      const t = peek();
      if (!t || t.t !== 'op' || !(t.v in PREC) || PREC[t.v] < min) break;
      p++;
      const right = expr(PREC[t.v] + (t.v === '^' ? 0 : 1));
      left = { k: 'bin', op: t.v, a: left, b: right };
    }
    return left;
  }
  if (!toks.length) throw new FormulaError('Formule vide');
  const n = expr(0);
  if (p < toks.length) throw new FormulaError(`« ${(toks[p] as { v: unknown }).v} » inattendu (parenthèse ou point-virgule manquant ?)`);
  return n;
}

/** The formula as it reads after being copied with an offset (relative parts move). */
export function shiftFormula(src: string, dr: number, dc: number): string {
  const body = src.replace(/^\s*=/, '');
  return '=' + body.replace(/((?:'[^']*'|[\p{L}_][\p{L}\p{N}_ .]*?)!)?(\$?)([A-Za-z]{1,3})(\$?)(\d+)(?![\p{L}\p{N}_(.])/gu, (all, sh: string | undefined, a1: string, col: string, a2: string, row: string, off: number) => {
    // do not touch text between quotes
    const before = body.slice(0, off);
    if ((before.match(/"/g) || []).length % 2) return all;
    const c = a1 ? colNum(col) : colNum(col) + dc;
    const r = a2 ? Number(row) : Number(row) + dr;
    if (c < 1 || r < 1) return (sh || '') + '#REF!';
    return (sh || '') + a1 + colName(c) + a2 + r;
  });
}

// ---- workbook ---------------------------------------------------------------------------------------------------

export interface NamedRange { sheet: string; r1: number; c1: number; r2: number; c2: number }

const fold = (s: string): string => s.normalize('NFD').replace(/[\u0300-\u036f]/g, '').toUpperCase();

export class Workbook {
  sheets = new Map<string, Map<string, Cell>>();
  order: string[] = [];
  names = new Map<string, NamedRange>();
  private cache = new Map<string, Scalar>();
  private computing = new Set<string>();
  today = (): number => { const d = new Date(); return toSerial(d.getFullYear(), d.getMonth() + 1, d.getDate()); };
  now = (): number => { const d = new Date(); return toSerial(d.getFullYear(), d.getMonth() + 1, d.getDate(), d.getHours(), d.getMinutes(), d.getSeconds()); };

  sheetKey(name?: string, current?: string): string | null {
    if (name === undefined) return current ?? this.order[0];
    const f = fold(name);
    return this.order.find((s) => fold(s) === f) ?? null;
  }

  addSheet(name: string): void { if (!this.sheets.has(name)) { this.sheets.set(name, new Map()); this.order.push(name); } }

  /** Sets what is typed in a cell (constant or formula). */
  set(sheet: string, a: string, raw: string, keepFormat?: Format): void {
    this.addSheet(sheet);
    const p = parseAddr(a);
    if (!p) throw new Error('adresse invalide ' + a);
    const key = addr(p.r, p.c);
    const cells = this.sheets.get(sheet) as Map<string, Cell>;
    this.cache.clear();
    if (raw.trim() === '') { cells.delete(key); return; }
    if (raw.trim().startsWith('=')) {
      let formula: Node | undefined;
      try { formula = parseFormula(raw); } catch { formula = undefined; }
      cells.set(key, { raw, value: formula ? null : NAME(), formula, format: keepFormat ?? null });
      return;
    }
    const c = parseConstant(raw);
    cells.set(key, { raw, value: c.value, format: keepFormat ?? c.format, decimals: c.decimals });
  }

  cell(sheet: string, r: number, c: number): Cell | undefined { return this.sheets.get(sheet)?.get(addr(r, c)); }

  clone(): Workbook {
    const w = new Workbook();
    for (const s of this.order) { w.addSheet(s); for (const [k, v] of this.sheets.get(s) as Map<string, Cell>) (w.sheets.get(s) as Map<string, Cell>).set(k, { ...v }); }
    for (const [k, v] of this.names) w.names.set(k, { ...v });
    w.today = this.today; w.now = this.now;
    return w;
  }

  /** Value of a cell (formulas computed, circular references detected). */
  value(sheet: string, r: number, c: number): Scalar {
    const cell = this.cell(sheet, r, c);
    if (!cell) return null;
    if (!cell.formula) return cell.value;
    const key = sheet + '!' + addr(r, c);
    if (this.cache.has(key)) return this.cache.get(key) as Scalar;
    if (this.computing.has(key)) return new XErr('#CIRC');
    this.computing.add(key);
    let v: Scalar;
    try { v = scalarIn(evaluate(cell.formula, { book: this, sheet, dr: 0, dc: 0 }), { book: this, sheet, dr: 0, dc: 0 }); } finally { this.computing.delete(key); }
    this.cache.set(key, v);
    return v;
  }

  /** Display format of a cell; a formula takes the format of the first cell it refers to (as Excel mostly does). */
  formatOf(sheet: string, r: number, c: number, depth = 0): { format: Format; decimals?: number } {
    const cell = this.cell(sheet, r, c);
    if (!cell) return { format: null };
    if (cell.format || !cell.formula || depth > 5) return { format: cell.format, decimals: cell.decimals };
    const ref = firstRef(cell.formula);
    if (ref) {
      const s = this.sheetKey(ref.sheet, sheet);
      if (s) return this.formatOf(s, ref.r, ref.c, depth + 1);
    }
    return { format: null };
  }

  /** Evaluates a formula typed by the learner as if it were in `at`, written in `origin` and copied there. */
  evalAt(formula: string, sheet: string, at: string, origin: string = at): Scalar {
    const n = parseFormula(formula);
    const a = parseAddr(at) as { r: number; c: number }, o = parseAddr(origin) as { r: number; c: number };
    const key = sheet + '!' + addr(a.r, a.c);
    this.computing.add(key);
    const ctx = { book: this, sheet, dr: a.r - o.r, dc: a.c - o.c };
    try { return scalarIn(evaluate(n, ctx), ctx); } finally { this.computing.delete(key); }
  }

  /** Used size of a sheet. */
  bounds(sheet: string): { rows: number; cols: number } {
    let rows = 0, cols = 0;
    for (const k of (this.sheets.get(sheet) || new Map()).keys()) {
      const p = parseAddr(k) as { r: number; c: number };
      rows = Math.max(rows, p.r); cols = Math.max(cols, p.c);
    }
    return { rows, cols };
  }
}

function firstRef(n: Node): (Node & { k: 'ref' }) | null {
  switch (n.k) {
    case 'ref': return n;
    case 'area': return n.a;
    case 'un': case 'pct': return firstRef(n.x);
    case 'bin': return firstRef(n.a) || firstRef(n.b);
    case 'call': {
      if (['NB', 'NBVAL', 'NB.SI', 'NB.SI.ENS', 'RANG', 'EQUIV', 'NB.VIDE', 'JOUR', 'MOIS', 'ANNEE', 'JOURSEM', 'HEURE', 'MINUTE', 'SECONDE', 'JOURS'].includes(n.f)) return null;
      if (n.f === 'RECHERCHEV' || n.f === 'RECHERCHEH' || n.f === 'INDEX') return null;
      for (const a of n.args) { const r = firstRef(a); if (r) return r; }
      return null;
    }
    default: return null;
  }
}

// ---- evaluation -------------------------------------------------------------------------------------------------

interface Ctx { book: Workbook; sheet: string; dr: number; dc: number }

function areaOf(n: Node, ctx: Ctx): Area | XErr {
  const v = evaluate(n, ctx);
  if (isArea(v)) return v;
  return isErr(v) ? v : VALUE();
}

function resolveRef(n: Node & { k: 'ref' }, ctx: Ctx): { sheet: string; r: number; c: number } | XErr {
  const sheet = ctx.book.sheetKey(n.sheet, ctx.sheet);
  if (!sheet) return REF();
  const r = n.ar ? n.r : n.r + ctx.dr, c = n.ac ? n.c : n.c + ctx.dc;
  if (r < 1 || c < 1) return REF();
  return { sheet, r, c };
}

function evaluate(n: Node, ctx: Ctx): Val {
  switch (n.k) {
    case 'missing': return null;
    case 'num': return n.v;
    case 'str': return n.v;
    case 'bool': return n.v;
    case 'err': return new XErr(n.v);
    case 'ref': {
      const p = resolveRef(n, ctx);
      if (isErr(p)) return p;
      return { kind: 'area', sheet: p.sheet, r1: p.r, c1: p.c, r2: p.r, c2: p.c };
    }
    case 'area': {
      const p = resolveRef(n.a, ctx), q = resolveRef(n.b, ctx);
      if (isErr(p)) return p;
      if (isErr(q)) return q;
      return { kind: 'area', sheet: p.sheet, r1: Math.min(p.r, q.r), c1: Math.min(p.c, q.c), r2: Math.max(p.r, q.r), c2: Math.max(p.c, q.c) };
    }
    case 'cols': {
      const sheet = ctx.book.sheetKey(n.sheet, ctx.sheet);
      if (!sheet) return REF();
      const c1 = n.a1 ? n.c1 : n.c1 + ctx.dc, c2 = n.a2 ? n.c2 : n.c2 + ctx.dc;
      return { kind: 'area', sheet, r1: 1, c1: Math.min(c1, c2), r2: Math.max(1, ctx.book.bounds(sheet).rows), c2: Math.max(c1, c2) };
    }
    case 'name': {
      const nr = ctx.book.names.get(fold(n.v));
      if (!nr) return NAME();
      return { kind: 'area', ...nr };
    }
    case 'un': {
      const x = num(scalarIn(evaluate(n.x, ctx), ctx));
      return isErr(x) ? x : n.op === '-' ? -x : x;
    }
    case 'pct': {
      const x = num(scalarIn(evaluate(n.x, ctx), ctx));
      return isErr(x) ? x : x / 100;
    }
    case 'bin': { const a = scalarIn(evaluate(n.a, ctx), ctx); const b = scalarIn(evaluate(n.b, ctx), ctx); return binary(n.op, a, b); }
    case 'call': return call(n.f, n.args, ctx);
  }
  return VALUE();
}

/** A range used where one value is expected: one cell → its value; same row/column as the formula (implicit intersection) is not modelled. */
function scalarIn(v: Val, ctx: Ctx): Scalar {
  if (!isArea(v)) return v;
  return v.r1 === v.r2 && v.c1 === v.c2 ? ctx.book.value(v.sheet, v.r1, v.c1) : VALUE();
}


function num(v: Scalar): number | XErr {
  if (isErr(v)) return v;
  if (v === null) return 0;
  if (typeof v === 'number') return v;
  if (typeof v === 'boolean') return v ? 1 : 0;
  const c = parseConstant(v);
  if (typeof c.value === 'number') return c.value;
  return VALUE();
}

/** Number shown as text by the French Excel (17,68 ; 0,1 ; 1E+20). */
export function numText(n: number): string {
  if (!Number.isFinite(n)) return '#NOMBRE!';
  const s = String(Number(n.toPrecision(15)));
  return s.replace('.', ',');
}
function text(v: Scalar): string | XErr {
  if (isErr(v)) return v;
  if (v === null) return '';
  if (typeof v === 'boolean') return v ? 'VRAI' : 'FAUX';
  if (typeof v === 'number') return numText(v);
  return v;
}

/** Excel comparison: numbers < texts < booleans; texts without case. */
function compare(a: Scalar, b: Scalar): number {
  const rank = (v: Scalar): number => (typeof v === 'number' || v === null ? 0 : typeof v === 'string' ? 1 : 2);
  if (a === null && typeof b === 'string') a = '';
  if (b === null && typeof a === 'string') b = '';
  if (a === null) a = 0;
  if (b === null) b = 0;
  const ra = rank(a), rb = rank(b);
  if (ra !== rb) return ra - rb;
  if (typeof a === 'string' && typeof b === 'string') { const x = a.toLowerCase(), y = b.toLowerCase(); return x < y ? -1 : x > y ? 1 : 0; }
  const x = Number(a), y = Number(b);
  return Math.abs(x - y) < 1e-12 ? 0 : x < y ? -1 : 1;
}

function binary(op: string, a: Scalar, b: Scalar): Scalar {
  if (isErr(a)) return a;
  if (isErr(b)) return b;
  if (op === '&') { const x = text(a), y = text(b); return isErr(x) ? x : isErr(y) ? y : x + y; }
  if (['=', '<>', '<', '>', '<=', '>='].includes(op)) {
    const c = compare(a, b);
    return op === '=' ? c === 0 : op === '<>' ? c !== 0 : op === '<' ? c < 0 : op === '>' ? c > 0 : op === '<=' ? c <= 0 : c >= 0;
  }
  const x = num(a), y = num(b);
  if (isErr(x)) return x;
  if (isErr(y)) return y;
  switch (op) {
    case '+': return x + y;
    case '-': return x - y;
    case '*': return x * y;
    case '/': return y === 0 ? DIV0() : x / y;
    case '^': { const r = Math.pow(x, y); return Number.isFinite(r) ? r : NUM(); }
  }
  return VALUE();
}

// ---- helpers for functions ----------------------------------------------------------------------------------------

function cellsOf(a: Area, book: Workbook): Scalar[] {
  const out: Scalar[] = [];
  for (let r = a.r1; r <= a.r2; r++) for (let c = a.c1; c <= a.c2; c++) out.push(book.value(a.sheet, r, c));
  return out;
}

/** Values of the arguments of SOMME, MOYENNE… : cells of ranges (numbers only) + typed values. */
function numbersOf(args: Node[], ctx: Ctx, countTextAsZero = false): number[] | XErr {
  const out: number[] = [];
  for (const a of args) {
    const v = evaluate(a, ctx);
    if (isArea(v)) {
      for (const x of cellsOf(v, ctx.book)) {
        if (isErr(x)) return x;
        if (typeof x === 'number') out.push(x);
        else if (countTextAsZero && (typeof x === 'string' || typeof x === 'boolean')) out.push(0);
      }
    } else {
      const n = num(v);
      if (isErr(n)) return n;
      out.push(n);
    }
  }
  return out;
}

function round(x: number, d: number, mode: 'near' | 'down' | 'up'): number {
  const f = Math.pow(10, d);
  const y = Number((Math.abs(x) * f).toPrecision(15));
  const r = mode === 'near' ? Math.floor(y + 0.5) : mode === 'down' ? Math.floor(y) : Math.ceil(y);
  return Math.sign(x) * r / f;
}

/** Criteria of SOMME.SI, NB.SI…: ">=80%", "<>Paris", "Lyon", "L*", 12. */
function criterion(c: Scalar): (v: Scalar) => boolean {
  if (typeof c === 'number' || typeof c === 'boolean' || c === null) return (v) => v !== null && !isErr(v) && compare(v, c) === 0;
  if (isErr(c)) return () => false;
  const m = /^(<=|>=|<>|<|>|=)?(.*)$/s.exec(c) as RegExpExecArray;
  const op = m[1] || '=', rhsRaw = m[2];
  const parsed = parseConstant(rhsRaw);
  const rhs = parsed.value;
  if (typeof rhs === 'number') {
    return (v) => {
      if (typeof v !== 'number') return op === '<>';
      const d = compare(v, rhs);
      return op === '=' ? d === 0 : op === '<>' ? d !== 0 : op === '<' ? d < 0 : op === '>' ? d > 0 : op === '<=' ? d <= 0 : d >= 0;
    };
  }
  const pattern = new RegExp('^' + rhsRaw.replace(/[.+^${}()|[\]\\]/g, '\\$&').replace(/~\*/g, '\u0001').replace(/\*/g, '.*').replace(/\?/g, '.').replace(/\u0001/g, '\\*') + '$', 'is');
  if (op === '=' ) return (v) => (rhsRaw === '' ? v === null || v === '' : typeof v === 'string' && pattern.test(v));
  if (op === '<>') return (v) => !(rhsRaw === '' ? v === null || v === '' : typeof v === 'string' && pattern.test(v));
  return (v) => {
    if (typeof v !== 'string') return false;
    const d = compare(v, rhsRaw);
    return op === '<' ? d < 0 : op === '>' ? d > 0 : op === '<=' ? d <= 0 : d >= 0;
  };
}

const sameShape = (a: Area, b: Area): boolean => a.r2 - a.r1 === b.r2 - b.r1 && a.c2 - a.c1 === b.c2 - b.c1;

/** For SOMME.SI.ENS & co: which cells (index in the range) meet every criterion. */
function matchAll(pairs: [Area, Scalar][], book: Workbook): boolean[] | XErr {
  const first = pairs[0][0];
  for (const [a] of pairs) if (!sameShape(a, first)) return VALUE();
  let ok: boolean[] | null = null;
  for (const [a, c] of pairs) {
    const test = criterion(c);
    const vals = cellsOf(a, book).map(test);
    ok = ok ? ok.map((x, i) => x && vals[i]) : vals;
  }
  return ok as boolean[];
}

function lookupIndex(v: Scalar, list: Scalar[], mode: 'exact' | 'le' | 'ge', wildcard = false): number {
  if (mode === 'exact') {
    if (wildcard && typeof v === 'string' && /[*?]/.test(v)) {
      const test = criterion(v);
      return list.findIndex((x) => test(x));
    }
    return list.findIndex((x) => x !== null && !isErr(x) && compare(x, v) === 0 && (typeof x === 'string') === (typeof v === 'string'));
  }
  let best = -1;
  for (let i = 0; i < list.length; i++) {
    const x = list[i];
    if (x === null || isErr(x) || (typeof x === 'string') !== (typeof v === 'string')) continue;
    const d = compare(x, v);
    if (mode === 'le') { if (d <= 0) best = i; else break; } // sorted ascending: stop at the first larger
    else if (d >= 0) best = i; else break; // sorted descending
  }
  return best;
}

// ---- functions --------------------------------------------------------------------------------------------------

export const FUNCTIONS = [
  'SOMME', 'MOYENNE', 'ARRONDI', 'ARRONDI.INF', 'ARRONDI.SUP', 'MIN', 'MAX', 'NB', 'NBVAL', 'NB.VIDE', 'SI', 'ET', 'OU', 'NON',
  'RECHERCHEV', 'RECHERCHEH', 'INDEX', 'EQUIV', 'RECHERCHEX', 'DECALER', 'MAINTENANT', 'AUJOURDHUI', 'DATE', 'MOIS', 'JOUR', 'ANNEE',
  'JOURS', 'SOMME.SI', 'NB.SI', 'RANG', 'ESTNA', 'ESTVIDE', 'ESTNUM', 'ESTTEXTE', 'ESTERREUR', 'SIERREUR', 'CONCATENER', 'CONCAT',
  'HEURE', 'MINUTE', 'SECONDE', 'JOURSEM', 'MOYENNE.SI', 'NB.SI.ENS', 'SOMME.SI.ENS', 'MOYENNE.SI.ENS', 'MIN.SI.ENS', 'MAX.SI.ENS',
  'ABS', 'ENT'
];

function call(f: string, args: Node[], ctx: Ctx): Val {
  const book = ctx.book;
  const arg = (i: number): Scalar => (args[i] && args[i].k !== 'missing' ? scalarIn(evaluate(args[i], ctx), ctx) : null);
  const has = (i: number): boolean => !!args[i] && args[i].k !== 'missing';
  const n = (i: number): number | XErr => num(arg(i));
  const need = (min: number, max = min): XErr | null => (args.length < min || args.length > max ? VALUE() : null);

  switch (f) {
    case 'SOMME': { const v = numbersOf(args, ctx); return isErr(v) ? v : v.reduce((s, x) => s + x, 0); }
    case 'MOYENNE': { const v = numbersOf(args, ctx); return isErr(v) ? v : v.length ? v.reduce((s, x) => s + x, 0) / v.length : DIV0(); }
    case 'MIN': { const v = numbersOf(args, ctx); return isErr(v) ? v : v.length ? Math.min(...v) : 0; }
    case 'MAX': { const v = numbersOf(args, ctx); return isErr(v) ? v : v.length ? Math.max(...v) : 0; }
    case 'ARRONDI': case 'ARRONDI.INF': case 'ARRONDI.SUP': {
      const e = need(2); if (e) return e;
      const x = n(0), d = n(1);
      if (isErr(x)) return x; if (isErr(d)) return d;
      return round(x, Math.trunc(d), f === 'ARRONDI' ? 'near' : f === 'ARRONDI.INF' ? 'down' : 'up');
    }
    case 'ABS': { const x = n(0); return isErr(x) ? x : Math.abs(x); }
    case 'ENT': { const x = n(0); return isErr(x) ? x : Math.floor(x); }
    case 'NB': case 'NBVAL': case 'NB.VIDE': {
      let count = 0;
      for (const a of args) {
        const v = evaluate(a, ctx);
        const vals = isArea(v) ? cellsOf(v, book) : [v as Scalar];
        for (const x of vals) {
          if (f === 'NB' && typeof x === 'number') count++;
          if (f === 'NBVAL' && x !== null) count++;
          if (f === 'NB.VIDE' && (x === null || x === '')) count++;
        }
      }
      return count;
    }
    case 'SI': {
      if (args.length < 2 || args.length > 3) return VALUE();
      const t = arg(0);
      if (isErr(t)) return t;
      const b = typeof t === 'string' ? NaN : num(t);
      if (isErr(b) || Number.isNaN(b)) return VALUE();
      if (b) return has(1) ? evaluateScalarOrArea(args[1], ctx) : 0;
      return args.length > 2 ? (has(2) ? evaluateScalarOrArea(args[2], ctx) : 0) : false;
    }
    case 'ET': case 'OU': {
      if (!args.length) return VALUE();
      const vals: boolean[] = [];
      for (const a of args) {
        const v = evaluate(a, ctx);
        for (const x of isArea(v) ? cellsOf(v, book) : [v as Scalar]) {
          if (isErr(x)) return x;
          if (typeof x === 'boolean') vals.push(x);
          else if (typeof x === 'number') vals.push(x !== 0);
          else if (!isArea(v) && typeof x === 'string') return VALUE();
        }
      }
      if (!vals.length) return VALUE();
      return f === 'ET' ? vals.every(Boolean) : vals.some(Boolean);
    }
    case 'NON': { const x = arg(0); if (isErr(x)) return x; const b = num(x); return isErr(b) ? b : !b; }
    case 'SIERREUR': { if (args.length !== 2) return VALUE(); const v = arg(0); return isErr(v) ? arg(1) : v; }
    case 'ESTNA': { const v = arg(0); return isErr(v) && v.code === '#N/A'; }
    case 'ESTERREUR': return isErr(arg(0));
    case 'ESTVIDE': {
      const v = evaluate(args[0], ctx);
      if (isArea(v)) { const c = book.cell(v.sheet, v.r1, v.c1); return !c || (c.value === null && !c.formula); }
      return false;
    }
    case 'ESTNUM': return typeof arg(0) === 'number';
    case 'ESTTEXTE': return typeof arg(0) === 'string';
    case 'CONCATENER': case 'CONCAT': {
      let s = '';
      for (const a of args) {
        const v = evaluate(a, ctx);
        for (const x of isArea(v) ? cellsOf(v, book) : [v as Scalar]) { const t = text(x); if (isErr(t)) return t; s += t; }
      }
      return s;
    }
    case 'RECHERCHEV': case 'RECHERCHEH': {
      if (args.length < 3 || args.length > 4) return VALUE();
      const v = arg(0);
      if (isErr(v)) return v;
      const t = areaOf(args[1], ctx);
      if (isErr(t)) return t;
      const idx = n(2);
      if (isErr(idx)) return idx;
      const approx = has(3) ? arg(3) : true;
      const exact = approx === false || approx === 0;
      const vert = f === 'RECHERCHEV';
      const size = vert ? t.c2 - t.c1 + 1 : t.r2 - t.r1 + 1;
      if (idx < 1) return VALUE();
      if (idx > size) return REF();
      const keys: Scalar[] = [];
      if (vert) for (let r = t.r1; r <= t.r2; r++) keys.push(book.value(t.sheet, r, t.c1));
      else for (let c = t.c1; c <= t.c2; c++) keys.push(book.value(t.sheet, t.r1, c));
      const i = lookupIndex(v, keys, exact ? 'exact' : 'le', exact);
      if (i < 0) return NA();
      return vert ? book.value(t.sheet, t.r1 + i, t.c1 + Math.trunc(idx) - 1) : book.value(t.sheet, t.r1 + Math.trunc(idx) - 1, t.c1 + i);
    }
    case 'EQUIV': {
      if (args.length < 2 || args.length > 3) return VALUE();
      const v = arg(0);
      if (isErr(v)) return v;
      const t = areaOf(args[1], ctx);
      if (isErr(t)) return t;
      if (t.r1 !== t.r2 && t.c1 !== t.c2) return NA();
      const type = has(2) ? n(2) : 1;
      if (isErr(type)) return type;
      const list = cellsOf(t, book);
      const i = lookupIndex(v, list, type === 0 ? 'exact' : type > 0 ? 'le' : 'ge', type === 0);
      return i < 0 ? NA() : i + 1;
    }
    case 'INDEX': {
      if (args.length < 2 || args.length > 3) return VALUE();
      const t = areaOf(args[0], ctx);
      if (isErr(t)) return t;
      let r = n(1), c = has(2) ? n(2) : 0;
      if (isErr(r)) return r; if (isErr(c)) return c;
      const h = t.r2 - t.r1 + 1, w = t.c2 - t.c1 + 1;
      if (!has(2) && h === 1) { c = r; r = 1; }
      if (!has(2) && w === 1) c = 1;
      if (r < 0 || c < 0 || r > h || c > w) return REF();
      if (r === 0 || c === 0) return { kind: 'area', sheet: t.sheet, r1: r ? t.r1 + r - 1 : t.r1, r2: r ? t.r1 + r - 1 : t.r2, c1: c ? t.c1 + c - 1 : t.c1, c2: c ? t.c1 + c - 1 : t.c2 };
      return { kind: 'area', sheet: t.sheet, r1: t.r1 + r - 1, c1: t.c1 + c - 1, r2: t.r1 + r - 1, c2: t.c1 + c - 1 };
    }
    case 'RECHERCHEX': {
      if (args.length < 3 || args.length > 6) return VALUE();
      const v = arg(0);
      if (isErr(v)) return v;
      const look = areaOf(args[1], ctx), ret = areaOf(args[2], ctx);
      if (isErr(look)) return look; if (isErr(ret)) return ret;
      const vert = look.c1 === look.c2;
      const list = cellsOf(look, book);
      const mode = has(4) ? n(4) : 0;
      if (isErr(mode)) return mode;
      let i: number;
      if (mode === 2) i = lookupIndex(v, list, 'exact', true);
      else {
        i = list.findIndex((x) => x !== null && !isErr(x) && compare(x, v) === 0);
        if (i < 0 && (mode === -1 || mode === 1)) {
          let best = -1;
          list.forEach((x, k) => {
            if (x === null || isErr(x) || (typeof x === 'string') !== (typeof v === 'string')) return;
            const d = compare(x, v);
            if (mode === -1 && d < 0 && (best < 0 || compare(x, list[best]) > 0)) best = k;
            if (mode === 1 && d > 0 && (best < 0 || compare(x, list[best]) < 0)) best = k;
          });
          i = best;
        }
      }
      if (i < 0) return has(3) ? arg(3) : NA();
      return vert
        ? { kind: 'area', sheet: ret.sheet, r1: ret.r1 + i, r2: ret.r1 + i, c1: ret.c1, c2: ret.c2 }
        : { kind: 'area', sheet: ret.sheet, r1: ret.r1, r2: ret.r2, c1: ret.c1 + i, c2: ret.c1 + i };
    }
    case 'DECALER': {
      if (args.length < 3 || args.length > 5) return VALUE();
      const base = areaOf(args[0], ctx);
      if (isErr(base)) return base;
      const dr = n(1), dc = n(2);
      if (isErr(dr)) return dr; if (isErr(dc)) return dc;
      const h = has(3) ? n(3) : base.r2 - base.r1 + 1, w = has(4) ? n(4) : base.c2 - base.c1 + 1;
      if (isErr(h)) return h; if (isErr(w)) return w;
      if (h < 1 || w < 1) return REF();
      const r1 = base.r1 + Math.trunc(dr), c1 = base.c1 + Math.trunc(dc);
      if (r1 < 1 || c1 < 1) return REF();
      return { kind: 'area', sheet: base.sheet, r1, c1, r2: r1 + Math.trunc(h) - 1, c2: c1 + Math.trunc(w) - 1 };
    }
    case 'AUJOURDHUI': return book.today();
    case 'MAINTENANT': return book.now();
    case 'DATE': {
      const y = n(0), m = n(1), d = n(2);
      if (isErr(y)) return y; if (isErr(m)) return m; if (isErr(d)) return d;
      return toSerial(y, m, d);
    }
    case 'JOUR': case 'MOIS': case 'ANNEE': case 'HEURE': case 'MINUTE': case 'SECONDE': case 'JOURSEM': {
      const x = n(0);
      if (isErr(x)) return x;
      if (x < 0) return NUM();
      const d = fromSerial(x);
      if (f === 'JOURSEM') {
        const type = has(1) ? n(1) : 1;
        if (isErr(type)) return type;
        return type === 2 ? ((d.wd + 6) % 7) + 1 : type === 3 ? (d.wd + 6) % 7 : d.wd + 1;
      }
      return f === 'JOUR' ? d.d : f === 'MOIS' ? d.m : f === 'ANNEE' ? d.y : f === 'HEURE' ? d.h : f === 'MINUTE' ? d.mi : d.s;
    }
    case 'JOURS': { const a = n(0), b = n(1); if (isErr(a)) return a; if (isErr(b)) return b; return Math.floor(a) - Math.floor(b); }
    case 'SOMME.SI': case 'MOYENNE.SI': {
      if (args.length < 2 || args.length > 3) return VALUE();
      const zone = areaOf(args[0], ctx);
      if (isErr(zone)) return zone;
      const crit = arg(1);
      const sum = has(2) ? areaOf(args[2], ctx) : zone;
      if (isErr(sum)) return sum;
      const test = criterion(crit);
      const keys = cellsOf(zone, book);
      const vals: number[] = [];
      keys.forEach((k, i) => {
        if (!test(k)) return;
        const r = sum.r1 + Math.floor(i / (zone.c2 - zone.c1 + 1)), c = sum.c1 + (i % (zone.c2 - zone.c1 + 1));
        const v = book.value(sum.sheet, r, c);
        if (typeof v === 'number') vals.push(v);
      });
      if (f === 'SOMME.SI') return vals.reduce((s, x) => s + x, 0);
      return vals.length ? vals.reduce((s, x) => s + x, 0) / vals.length : DIV0();
    }
    case 'NB.SI': {
      if (args.length !== 2) return VALUE();
      const zone = areaOf(args[0], ctx);
      if (isErr(zone)) return zone;
      const test = criterion(arg(1));
      return cellsOf(zone, book).filter(test).length;
    }
    case 'NB.SI.ENS': case 'SOMME.SI.ENS': case 'MOYENNE.SI.ENS': case 'MIN.SI.ENS': case 'MAX.SI.ENS': {
      const counting = f === 'NB.SI.ENS';
      const start = counting ? 0 : 1;
      if ((args.length - start) < 2 || (args.length - start) % 2) return VALUE();
      const pairs: [Area, Scalar][] = [];
      for (let i = start; i < args.length; i += 2) {
        const a = areaOf(args[i], ctx);
        if (isErr(a)) return a;
        pairs.push([a, arg(i + 1)]);
      }
      const ok = matchAll(pairs, book);
      if (isErr(ok)) return ok;
      if (counting) return ok.filter(Boolean).length;
      const target = areaOf(args[0], ctx);
      if (isErr(target)) return target;
      if (!sameShape(target, pairs[0][0])) return VALUE();
      const vals = cellsOf(target, book).filter((v, i) => ok[i] && typeof v === 'number') as number[];
      if (f === 'SOMME.SI.ENS') return vals.reduce((s, x) => s + x, 0);
      if (f === 'MOYENNE.SI.ENS') return vals.length ? vals.reduce((s, x) => s + x, 0) / vals.length : DIV0();
      if (!vals.length) return 0;
      return f === 'MIN.SI.ENS' ? Math.min(...vals) : Math.max(...vals);
    }
    case 'RANG': {
      if (args.length < 2 || args.length > 3) return VALUE();
      const v = n(0);
      if (isErr(v)) return v;
      const zone = areaOf(args[1], ctx);
      if (isErr(zone)) return zone;
      const order = has(2) ? n(2) : 0;
      if (isErr(order)) return order;
      const nums = cellsOf(zone, book).filter((x): x is number => typeof x === 'number');
      if (!nums.some((x) => Math.abs(x - v) < 1e-12)) return NA();
      return 1 + nums.filter((x) => (order ? x < v - 1e-12 : x > v + 1e-12)).length;
    }
  }
  return NAME();
}

function evaluateScalarOrArea(n: Node, ctx: Ctx): Val {
  const v = evaluate(n, ctx);
  return v;
}

// ---- display ----------------------------------------------------------------------------------------------------

const thousands = (s: string): string => s.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');

/** How a value looks in a cell. */
export function display(v: Scalar, format: Format = null, decimals?: number): string {
  if (v === null) return '';
  if (isErr(v)) return v.code === '#CIRC' ? '0 ⚠' : v.code;
  if (typeof v === 'boolean') return v ? 'VRAI' : 'FAUX';
  if (typeof v === 'string') return v;
  switch (format) {
    case 'eur': {
      const [i, d] = Math.abs(v).toFixed(2).split('.');
      return (v < 0 ? '-' : '') + thousands(i) + ',' + d + ' €';
    }
    case 'pct': {
      const dd = decimals ?? (Number.isInteger(Math.round(v * 1e6) / 1e4) ? 0 : 2);
      return (v * 100).toFixed(dd).replace('.', ',') + ' %';
    }
    case 'date': case 'datetime': case 'time': {
      const d = fromSerial(v), p = (x: number): string => String(x).padStart(2, '0');
      const date = `${p(d.d)}/${p(d.m)}/${d.y}`, time = `${p(d.h)}:${p(d.mi)}${d.s ? ':' + p(d.s) : ''}`;
      return format === 'date' ? date : format === 'time' ? time : `${date} ${time}`;
    }
  }
  const s = numText(Math.abs(v) >= 1e11 || (Math.abs(v) < 1e-9 && v !== 0) ? Number(v.toPrecision(10)) : Number(v.toPrecision(11)));
  const [i, d] = s.split(',');
  return /e/i.test(s) ? s : (v < 0 && !i.startsWith('-') ? '-' : '') + thousands(i) + (d ? ',' + d : '');
}

/** Same result? (numbers to 1e-9, texts without case and outer spaces, errors by code) */
export function sameValue(a: Scalar, b: Scalar): boolean {
  if (isErr(a) || isErr(b)) return isErr(a) && isErr(b) && a.code === b.code;
  if ((a === null || a === '') && (b === null || b === '')) return true;
  if (typeof a === 'number' && typeof b === 'number') return Math.abs(a - b) <= 1e-9 * Math.max(1, Math.abs(a), Math.abs(b));
  if (typeof a === 'string' && typeof b === 'string') return a.trim().toLowerCase() === b.trim().toLowerCase();
  return a === b;
}

// ---- sheet files (content/<matière>/<cours>/feuilles/<id>.tab) ------------------------------------------------------

export interface SheetFile { id: string; title: string; ref: { page: number; section: string }; note?: string; book: Workbook; names: { name: string; area: string; sheet: string }[] }

/**
 * Format:
 *   -- title: …            -- ref: 18 | section            -- note: …
 *   -- nom: Tranche = A4:B8        (or  -- nom: Salaries = Salaries!A2:C15)
 *   == Feuil1                       (sheet; optional, default Feuil1)
 *   @A3                             (grid starting at A3; one line per row, cells separated by « | »; ends at a blank line)
 *   Tranche | Tx de réduction
 *   1 | 50%
 *   B23: 0,3                        (one cell)
 *   D4: =C4*(1+$B$2)                (formulas allowed)
 */
export function parseSheetFile(id: string, text: string): SheetFile {
  const book = new Workbook();
  let sheet = 'Feuil1';
  let title = id, note: string | undefined, ref = { page: 1, section: '' };
  const names: SheetFile['names'] = [];
  let grid: { r: number; c: number } | null = null;
  const lines = text.replace(/\r/g, '').split('\n');
  lines.forEach((line, n) => {
    const where = `${id}.tab:${n + 1}`;
    if (line.startsWith('--')) {
      const m = /^--\s*(title|ref|note|nom)\s*:\s*(.*)$/i.exec(line);
      if (!m) return;
      const k = m[1].toLowerCase(), v = m[2].trim();
      if (k === 'title') title = v;
      else if (k === 'note') note = v;
      else if (k === 'ref') { const [p, s = ''] = v.split('|').map((x) => x.trim()); ref = { page: Number(p) || 1, section: s }; }
      else {
        const nm = /^([\p{L}_][\p{L}\p{N}_.]*)\s*=\s*(?:(?:'([^']+)'|([^!]+))!)?(.+)$/u.exec(v);
        if (!nm) throw new Error(`${where} : nom invalide`);
        names.push({ name: nm[1], sheet: nm[2] || nm[3] || '', area: nm[4].trim() });
      }
      return;
    }
    if (line.startsWith('==')) { sheet = line.replace(/^==\s*/, '').trim() || 'Feuil1'; book.addSheet(sheet); grid = null; return; }
    if (!line.trim()) { grid = null; return; }
    const at = /^@\s*([A-Za-z]{1,3}\d+)\s*$/.exec(line);
    if (at) { grid = parseAddr(at[1]); book.addSheet(sheet); return; }
    const one = /^([A-Za-z]{1,3}\d+)\s*:\s?(.*)$/.exec(line);
    if (one) { grid = null; book.set(sheet, one[1], one[2]); return; }
    if (grid) {
      line.split('|').forEach((cell, k) => { const v = cell.trim(); if (v) book.set(sheet, addr((grid as { r: number }).r, (grid as { c: number }).c + k), v); });
      grid = { r: grid.r + 1, c: grid.c };
      return;
    }
    throw new Error(`${where} : ligne incomprise « ${line} » (une grille commence par @A1, une cellule s’écrit A1: valeur)`);
  });
  if (!book.order.length) book.addSheet('Feuil1');
  for (const nm of names) {
    const s = nm.sheet ? book.sheetKey(nm.sheet) : book.order[0];
    const a = parseArea(nm.area);
    if (!s || !a) throw new Error(`${id}.tab : le nom ${nm.name} vise une zone invalide`);
    book.names.set(fold(nm.name), { sheet: s, ...a });
    nm.sheet = s;
  }
  return { id, title, ref, note, book, names };
}

// ---- grading ----------------------------------------------------------------------------------------------------

export interface CellCheck { cell: string; mine: Scalar; want: Scalar; ok: boolean; formula: string; scenario?: string }
export interface FormulaVerdict { ok: boolean; why?: string; checks: CellCheck[] }

/** Cells of the copy range ("J13:J21"), the origin first. */
export function targetsOf(origin: string, range?: string): string[] {
  if (!range) return [origin.toUpperCase()];
  const a = parseArea(range);
  if (!a) return [origin.toUpperCase()];
  const out: string[] = [];
  for (let r = a.r1; r <= a.r2; r++) for (let c = a.c1; c <= a.c2; c++) out.push(addr(r, c));
  return out;
}

/** Scenario lines "B3=P005 ; B4=" → list of [cell, typed value]. */
export function parseScenarios(src?: string): { label: string; sets: [string, string][] }[] {
  if (!src) return [];
  return src.split('\n').map((l) => l.trim()).filter(Boolean).map((l) => ({
    label: l,
    sets: l.split(';').map((p) => p.trim()).filter(Boolean).map((p) => { const i = p.indexOf('='); return [p.slice(0, i).trim(), p.slice(i + 1).trim()] as [string, string]; })
  }));
}

export function gradeFormula(
  file: SheetFile, sheet: string | undefined, origin: string, range: string | undefined, solution: string, answer: string, scenarios?: string
): FormulaVerdict {
  const s = sheet ? file.book.sheetKey(sheet) || file.book.order[0] : file.book.order[0];
  if (!answer.trim().startsWith('=')) return { ok: false, why: 'Une formule commence toujours par le signe =.', checks: [] };
  try { parseFormula(answer); } catch (e) { return { ok: false, why: 'Formule mal écrite : ' + (e as Error).message + '.', checks: [] }; }
  const unknown = unknownFunctions(answer);
  if (unknown.length) return { ok: false, why: `Fonction inconnue : ${unknown.join(', ')} (#NOM?). Vérifie l’orthographe (en français, sans accent : RECHERCHEV, SOMME.SI…).`, checks: [] };
  const checks: CellCheck[] = [];
  const runs = [{ label: '', sets: [] as [string, string][] }, ...parseScenarios(scenarios)];
  for (const run of runs) {
    const book = file.book.clone();
    const targets = targetsOf(origin, range);
    for (const t of targets) book.set(s, t, '');
    for (const [c, v] of run.sets) book.set(s, c, v);
    for (const t of targets) {
      const mine = book.evalAt(answer, s, t, origin);
      const want = book.evalAt(solution, s, t, origin);
      const a = parseAddr(t) as { r: number; c: number }, o = parseAddr(origin) as { r: number; c: number };
      checks.push({ cell: t, mine, want, ok: sameValue(mine, want), formula: shiftFormula(answer, a.r - o.r, a.c - o.c), scenario: run.label || undefined });
    }
  }
  const bad = checks.filter((c) => !c.ok);
  if (!bad.length) return { ok: true, checks };
  const b = bad[0];
  const fmt = (v: Scalar): string => (v === null || v === '' ? '(vide)' : typeof v === 'string' ? `« ${v} »` : display(v));
  const where = b.scenario ? ` (essai : ${b.scenario})` : '';
  let why = `En ${b.cell}${where}, ta formule donne ${fmt(b.mine)} : ce n’est pas le résultat attendu.`;
  if (b.cell !== origin.toUpperCase() && checks.find((c) => c.cell === origin.toUpperCase() && !c.scenario)?.ok) why += ' Elle est juste dans la première cellule mais pas une fois recopiée : vérifie les $.';
  return { ok: false, why, checks };
}

export function unknownFunctions(formula: string): string[] {
  const out = new Set<string>();
  const walk = (n: Node): void => {
    if (n.k === 'call') { if (!FUNCTIONS.includes(n.f)) out.add(n.f); n.args.forEach(walk); }
    else if (n.k === 'bin') { walk(n.a); walk(n.b); }
    else if (n.k === 'un' || n.k === 'pct') walk(n.x);
  };
  try { walk(parseFormula(formula)); } catch { /* syntax errors are reported elsewhere */ }
  return [...out];
}
