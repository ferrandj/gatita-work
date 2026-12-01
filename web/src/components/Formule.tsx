import { useEffect, useMemo, useRef, useState, type ReactNode } from 'react';
import type { FormuleEx } from '../content/types';
import { getSheet } from '../content';
import {
  addr, colName, display, gradeFormula, parseAddr, shiftFormula, targetsOf, unknownFunctions, isErr,
  type CellCheck, type Scalar, type SheetFile
} from '../lib/tableur';

/** A sheet drawn like a spreadsheet: column letters, row numbers, values; the cells to fill are marked. */
export function SheetView({ file, sheet, targets = [], highlight }: { file: SheetFile; sheet: string; targets?: string[]; highlight?: Record<string, string> }): ReactNode {
  const book = file.book;
  const { rows, cols } = book.bounds(sheet);
  const tset = new Set(targets);
  let maxR = rows, maxC = cols;
  for (const t of targets) { const p = parseAddr(t); if (p) { maxR = Math.max(maxR, p.r); maxC = Math.max(maxC, p.c); } }
  const R = Array.from({ length: maxR }, (_, i) => i + 1), C = Array.from({ length: maxC }, (_, i) => i + 1);
  const wrap = useRef<HTMLDivElement>(null);
  const first = targets[0];
  // show the cell to fill: scroll the sheet so that it is visible (with a bit of context on the left and above)
  useEffect(() => {
    const w = wrap.current, td = w?.querySelector('td.target') as HTMLElement | null;
    if (!w || !td) return;
    w.scrollLeft = Math.max(0, td.offsetLeft - w.clientWidth / 3);
    w.scrollTop = Math.max(0, td.offsetTop - w.clientHeight / 3);
  }, [first, sheet]);
  return (
    <div className="sheet-wrap" ref={wrap}>
      <table className="sheet" aria-label={`Feuille ${sheet}`}>
        <thead><tr><th className="corner" />{C.map((c) => <th key={c}>{colName(c)}</th>)}</tr></thead>
        <tbody>
          {R.map((r) => (
            <tr key={r}>
              <th>{r}</th>
              {C.map((c) => {
                const a = addr(r, c);
                if (highlight && a in highlight) return <td key={c} className="target filled">{highlight[a]}</td>;
                if (tset.has(a)) return <td key={c} className="target">?</td>;
                const cell = book.cell(sheet, r, c);
                if (!cell) return <td key={c} />;
                const v = book.value(sheet, r, c);
                const f = book.formatOf(sheet, r, c);
                const txt = display(v, f.format, f.decimals);
                return <td key={c} className={typeof v === 'number' ? 'num' : isErr(v) ? 'err' : ''} title={cell.formula ? `${a} ${cell.raw}` : `${a} : ${txt}`}>{txt}</td>;
              })}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const show = (v: Scalar): string => (v === null || v === '' ? '(vide)' : display(v));

export function FormuleInput({ ex, locked, onCheck, onChecks }: {
  ex: FormuleEx; locked: boolean; onCheck: (ok: boolean, why?: string) => void; onChecks: (c: CellCheck[]) => void;
}): ReactNode {
  const file = getSheet(ex.feuille);
  const sheet = file ? (ex.onglet ? file.book.sheetKey(ex.onglet) || file.book.order[0] : file.book.order[0]) : '';
  const [tab, setTab] = useState(sheet);
  const [text, setText] = useState('=');
  const [hint, setHint] = useState(false);
  const [preview, setPreview] = useState<Record<string, string> | null>(null);
  const [err, setErr] = useState('');
  const targets = useMemo(() => targetsOf(ex.cellule, ex.recopie), [ex]);
  useEffect(() => { setText('='); setPreview(null); setErr(''); setHint(false); setTab(sheet); }, [ex.id, sheet]);
  if (!file) return <p className="err">Feuille « {ex.feuille} » introuvable.</p>;

  const run = (): void => {
    const g = gradeFormula(file, sheet, ex.cellule, ex.recopie, ex.solution, text);
    if (!g.checks.length) { setErr(g.why || ''); setPreview(null); return; }
    setErr('');
    setPreview(Object.fromEntries(g.checks.filter((c) => !c.scenario).map((c) => [c.cell, show(c.mine)])));
  };
  const check = (): void => {
    const g = gradeFormula(file, sheet, ex.cellule, ex.recopie, ex.solution, text, ex.essais);
    setPreview(g.checks.length ? Object.fromEntries(g.checks.filter((c) => !c.scenario).map((c) => [c.cell, show(c.mine)])) : null);
    onChecks(g.checks);
    onCheck(g.ok, g.why);
  };
  const unknown = text.length > 2 ? unknownFunctions(text) : [];
  return (
    <div className="formule">
      <details className="schema" open>
        <summary>📊 {file.title}</summary>
        {file.book.order.length > 1 && (
          <div className="seg sheet-tabs" role="tablist">
            {file.book.order.map((s) => <button key={s} type="button" aria-pressed={tab === s} onClick={() => setTab(s)}>{s}</button>)}
          </div>
        )}
        <SheetView file={file} sheet={tab} targets={tab === sheet ? targets : []} highlight={tab === sheet ? preview || undefined : undefined} />
        {file.names.length > 0 && (
          <p className="hint">Noms : {file.names.map((n) => `${n.name} = ${file.book.order.length > 1 ? n.sheet + '!' : ''}${n.area}`).join(' · ')}</p>
        )}
        {file.note && <p className="hint">{file.note}</p>}
        <p className="hint">Données reprises du cours (p. {file.ref.page}) ou inventées pour s’entraîner. Touche une cellule calculée sur ordinateur pour voir sa formule.</p>
      </details>
      <label className="fx">
        <span>{ex.cellule}{ex.recopie ? ` (recopiée sur ${ex.recopie})` : ''}</span>
        <input className="code" value={text} disabled={locked} spellCheck={false} autoCapitalize="characters" autoCorrect="off"
          aria-label={`Formule de la cellule ${ex.cellule}`} onChange={(e) => setText(e.target.value)}
          onKeyDown={(e) => { if (e.key === 'Enter' && !locked && text.trim().length > 1) check(); }} />
      </label>
      {unknown.length > 0 && <p className="hint">⚠️ Fonction inconnue : {unknown.join(', ')}</p>}
      <div className="row">
        {!locked && <button type="button" className="btn" disabled={text.trim().length < 2} onClick={check}>Vérifier</button>}
        <button type="button" className="btn ghost" disabled={text.trim().length < 2} onClick={run}>▶ Calculer</button>
        {ex.hint && !locked && <button type="button" className="btn ghost" onClick={() => setHint((h) => !h)}>💡 Indice</button>}
      </div>
      {hint && ex.hint && <p className="note">💡 {ex.hint}</p>}
      {err && <p className="err">⚠️ {err}</p>}
    </div>
  );
}

/** After the check: each cell (and test case) with the learner's value, the expected one and the formula as copied. */
export function FormuleChecks({ checks, solution, origin }: { checks: CellCheck[]; solution: string; origin: string }): ReactNode {
  if (!checks.length) return null;
  const o = parseAddr(origin) as { r: number; c: number };
  return (
    <div className="tbl result">
      <table>
        <thead><tr><th>Cellule</th><th>Ta formule recopiée</th><th>Ton résultat</th><th>Attendu</th></tr></thead>
        <tbody>
          {checks.map((c, i) => {
            const p = parseAddr(c.cell) as { r: number; c: number };
            return (
              <tr key={i} className={c.ok ? 'ok' : 'ko'}>
                <td>{c.ok ? '✅' : '❌'} {c.cell}{c.scenario ? <small className="hint"> · essai {c.scenario}</small> : null}</td>
                <td><code>{c.formula}</code></td>
                <td>{show(c.mine)}</td>
                <td title={shiftFormula(solution, p.r - o.r, p.c - o.c)}>{show(c.want)}</td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}
