import { useEffect, useMemo, useState, type ReactNode } from 'react';
import type { CalculEx, ClasseEx, EcritureEx } from '../content/types';
import { getAccounts } from '../content';
import { accountName, fmtAmount, gradeEntries, gradeField, parseAmount, type MyLine } from '../lib/compta';
import { rng, shuffle } from '../lib/pick';

type Check = (ok: boolean, why?: string) => void;

const blank = (): MyLine => ({ compte: '', debit: '', credit: '' });
const total = (ls: MyLine[], k: 'debit' | 'credit'): number => ls.reduce((s, l) => s + (parseAmount(l[k]) || 0), 0);

/** The journal: the learner writes one or several entries (account, debit, credit), as on paper. */
export function EcritureInput({ ex, locked, onCheck }: { ex: EcritureEx; locked: boolean; onCheck: Check }): ReactNode {
  const plan = getAccounts();
  const start = (): MyLine[][] => [[blank(), blank()]];
  const [arts, setArts] = useState<MyLine[][]>(start);
  const [okArts, setOkArts] = useState<boolean[]>([]);
  const [hint, setHint] = useState(false);
  useEffect(() => { setArts(start()); setOkArts([]); setHint(false); }, [ex.id]);
  useEffect(() => { if (!locked) setOkArts([]); }, [locked]);

  const set = (a: number, i: number, k: keyof MyLine, v: string): void => setArts((x) => x.map((art, j) => (j !== a ? art : art.map((l, n) => {
    if (n !== i) return l;
    const nl = { ...l, [k]: v };
    // a line goes to the debit OR to the credit: typing on one side clears the other one
    if (k === 'debit' && v.trim()) nl.credit = '';
    if (k === 'credit' && v.trim()) nl.debit = '';
    return nl;
  }))));
  const addLine = (a: number): void => setArts((x) => x.map((art, j) => (j === a ? [...art, blank()] : art)));
  const delLine = (a: number, i: number): void => setArts((x) => x.map((art, j) => (j === a ? art.filter((_, n) => n !== i) : art)).filter((art) => art.length));
  const check = (): void => {
    const v = gradeEntries(ex.articles, arts);
    setOkArts(v.articleOk);
    onCheck(v.ok, v.why);
  };
  const filled = arts.some((a) => a.some((l) => l.compte.trim() && (l.debit.trim() || l.credit.trim())));

  return (
    <div className="journal">
      <p className="hint">{ex.articles.length > 1 ? `${ex.articles.length} écritures attendues. ` : ''}Pour chaque ligne : le numéro de compte, puis le montant au <b>débit</b> ou au <b>crédit</b>.</p>
      {arts.map((art, a) => {
        const d = total(art, 'debit'), c = total(art, 'credit');
        const bal = Math.abs(d - c) < 0.005;
        return (
          <fieldset key={a} className={'jr-art' + (locked && okArts.length ? (okArts[a] ? ' right' : ' wrong') : '')}>
            <legend>Écriture {a + 1}</legend>
            <div className="jr-head" aria-hidden="true"><span>Compte</span><span>Débit</span><span>Crédit</span><span /></div>
            {art.map((l, i) => {
              const name = accountName(plan, l.compte);
              return (
                <div key={i} className={'jr-line' + (l.credit.trim() ? ' cr' : '')}>
                  <div className="jr-acc">
                    <input className="code" inputMode="numeric" value={l.compte} disabled={locked} placeholder="n°" aria-label={`Écriture ${a + 1}, ligne ${i + 1} : numéro de compte`}
                      onChange={(e) => set(a, i, 'compte', e.target.value.replace(/[^\d]/g, '').slice(0, 8))} />
                    <small className="jr-name">{l.compte ? (name || '?') : ''}</small>
                  </div>
                  <input className="num" inputMode="decimal" value={l.debit} disabled={locked} placeholder="débit" aria-label={`Écriture ${a + 1}, ligne ${i + 1} : débit`}
                    onChange={(e) => set(a, i, 'debit', e.target.value)} />
                  <input className="num" inputMode="decimal" value={l.credit} disabled={locked} placeholder="crédit" aria-label={`Écriture ${a + 1}, ligne ${i + 1} : crédit`}
                    onChange={(e) => set(a, i, 'credit', e.target.value)} />
                  {!locked ? <button type="button" className="icon" aria-label="Supprimer la ligne" onClick={() => delLine(a, i)}>✕</button> : <span />}
                </div>
              );
            })}
            <div className="jr-foot">
              {!locked && <button type="button" className="btn ghost small" onClick={() => addLine(a)}>+ ligne</button>}
              <span className={'jr-tot' + (d || c ? (bal ? ' ok' : ' ko') : '')}>Total {fmtAmount(d)} | {fmtAmount(c)} {d || c ? (bal ? '✔ équilibrée' : '≠ déséquilibrée') : ''}</span>
            </div>
          </fieldset>
        );
      })}
      {!locked && (
        <div className="row">
          <button type="button" className="btn" disabled={!filled} onClick={check}>Vérifier</button>
          <button type="button" className="btn ghost" onClick={() => setArts((x) => [...x, [blank(), blank()]])}>+ écriture</button>
          {ex.hint && <button type="button" className="btn ghost" onClick={() => setHint((h) => !h)}>💡 Indice</button>}
        </div>
      )}
      {hint && ex.hint && <p className="note">💡 {ex.hint}</p>}
    </div>
  );
}

/** The solution, presented like the journal of the course. */
export function Journal({ ex }: { ex: EcritureEx }): ReactNode {
  const plan = getAccounts();
  return (
    <div className="tbl journal-sol">
      <table>
        <thead><tr><th>Compte</th><th>Libellé</th><th className="num">Débit</th><th className="num">Crédit</th></tr></thead>
        <tbody>
          {ex.articles.map((a, k) => [
            <tr key={'h' + k} className="jr-label"><td colSpan={4}>{a.label || `Écriture ${k + 1}`}</td></tr>,
            ...a.lines.map((l, i) => (
              <tr key={k + '-' + i} className={l.credit ? 'cr' : ''}>
                <td><code>{l.comptes[0]}</code>{l.comptes.length > 1 && <small className="hint"> (ou {l.comptes.slice(1).join(', ')})</small>}</td>
                <td>{l.libelle || accountName(plan, l.comptes[0])}</td>
                <td className="num">{l.debit ? fmtAmount(l.debit) : ''}</td>
                <td className="num">{l.credit ? fmtAmount(l.credit) : ''}</td>
              </tr>
            ))
          ])}
        </tbody>
      </table>
    </div>
  );
}

/** Amounts to compute. */
export function CalculInput({ ex, locked, onCheck }: { ex: CalculEx; locked: boolean; onCheck: Check }): ReactNode {
  const [vals, setVals] = useState<string[]>(() => ex.fields.map(() => ''));
  const [hint, setHint] = useState(false);
  useEffect(() => { setVals(ex.fields.map(() => '')); setHint(false); }, [ex.id]);
  const res = ex.fields.map((f, i) => gradeField(f, vals[i]));
  const check = (): void => {
    const bad = res.filter((r) => !r).length;
    onCheck(!bad, bad ? (ex.fields.length > 1 ? `${bad} montant(s) sur ${ex.fields.length} à revoir.` : undefined) : undefined);
  };
  return (
    <div className="calc">
      {ex.fields.map((f, i) => (
        <label key={i} className={'calc-f' + (locked ? (res[i] ? ' right' : ' wrong') : '')}>
          <span>{f.label}</span>
          <span className="calc-in">
            <input className="num" inputMode="decimal" value={vals[i]} disabled={locked} aria-label={f.label}
              onChange={(e) => setVals((v) => v.map((x, j) => (j === i ? e.target.value : x)))}
              onKeyDown={(e) => { if (e.key === 'Enter' && !locked && vals.every((v) => v.trim())) check(); }} />
            {f.unit && <i>{f.unit}</i>}
          </span>
        </label>
      ))}
      {!locked && (
        <div className="row">
          <button type="button" className="btn" disabled={vals.some((v) => !v.trim())} onClick={check}>Vérifier</button>
          {ex.hint && <button type="button" className="btn ghost" onClick={() => setHint((h) => !h)}>💡 Indice</button>}
        </div>
      )}
      {hint && ex.hint && <p className="note">💡 {ex.hint}</p>}
    </div>
  );
}

export function CalculSolution({ ex }: { ex: CalculEx }): ReactNode {
  return <ul className="plain">{ex.fields.map((f, i) => <li key={i}>{f.label} : <b>{fmtAmount(f.value) + (f.unit ? ' ' + f.unit : '')}</b></li>)}</ul>;
}

/** Items to put in the right category. */
export function ClasseInput({ ex, locked, onCheck }: { ex: ClasseEx; locked: boolean; onCheck: Check }): ReactNode {
  const order = useMemo(() => shuffle(ex.items.map((_, i) => i), rng(ex.id)), [ex]);
  const [sel, setSel] = useState<number[]>(() => ex.items.map(() => -1));
  useEffect(() => setSel(ex.items.map(() => -1)), [ex]);
  const check = (): void => {
    const bad = ex.items.filter((it, i) => sel[i] !== it.cat).length;
    onCheck(!bad, bad ? `${bad} élément(s) sur ${ex.items.length} mal classé(s).` : undefined);
  };
  return (
    <div className="classe">
      {order.map((i) => {
        const it = ex.items[i];
        const st = locked ? (sel[i] === it.cat ? ' right' : ' wrong') : '';
        return (
          <div key={i} className={'cl-item' + st}>
            <span className="cl-label">{it.label}</span>
            <div className="seg cl-cats" role="radiogroup" aria-label={it.label}>
              {ex.categories.map((c, k) => (
                <button key={k} type="button" role="radio" aria-checked={sel[i] === k} aria-pressed={sel[i] === k} disabled={locked}
                  className={locked && k === it.cat && sel[i] !== k ? 'expected' : ''}
                  onClick={() => setSel((s) => s.map((x, j) => (j === i ? k : x)))}>{c}</button>
              ))}
            </div>
          </div>
        );
      })}
      {!locked && <button type="button" className="btn" disabled={sel.some((s) => s < 0)} onClick={check}>Vérifier</button>}
    </div>
  );
}

export function ClasseSolution({ ex }: { ex: ClasseEx }): ReactNode {
  return (
    <div className="tbl"><table><tbody>
      {ex.categories.map((c, k) => (
        <tr key={k}><th>{c}</th><td>{ex.items.filter((it) => it.cat === k).map((it) => it.label).join(' · ') || '—'}</td></tr>
      ))}
    </tbody></table></div>
  );
}
