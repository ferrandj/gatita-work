import { describe, expect, it } from 'vitest';
import { accountName, fmtAmount, gradeEntries, gradeField, normAccount, parseAmount, parseArticles, parseFields, parseItems } from './compta';

const sol = parseArticles(`
# Achat
607 | Achats de marchandises | 1 500 |
401 | Fournisseurs | | 1 500
# Paiement
401 | Fournisseurs | 1 500 |
531/53 | Caisse | | 1 500
`).articles;
const L = (compte: string, debit = '', credit = ''): { compte: string; debit: string; credit: string } => ({ compte, debit, credit });

describe('amounts', () => {
  it('reads French numbers', () => {
    expect(parseAmount('35 000')).toBe(35000);
    expect(parseAmount('35 000,50 €')).toBe(35000.5);
    expect(parseAmount('1.200,5')).toBe(1200.5);
    expect(parseAmount('1.200')).toBe(1200);
    expect(parseAmount('-1 200')).toBe(-1200);
    expect(parseAmount('− 200')).toBe(-200);
    expect(parseAmount('12%')).toBe(0.12);
    expect(parseAmount('abc')).toBeNaN();
    expect(parseAmount('')).toBeNaN();
  });
  it('writes them', () => {
    expect(fmtAmount(35000)).toBe('35 000');
    expect(fmtAmount(4351.5)).toBe('4 351,50');
  });
});

describe('accounts', () => {
  it('ignores final zeros', () => {
    expect(normAccount('512000')).toBe('512');
    expect(normAccount('5310')).toBe('531');
    expect(normAccount('530')).toBe('53');
    expect(normAccount('101')).toBe('101');
    expect(normAccount('10')).toBe('10');
  });
  it('names an account or its parent', () => {
    const plan = { '60': 'Achats', '606': 'Achats non stockés', '512': 'Banques' };
    expect(accountName(plan, '512000')).toBe('Banques');
    expect(accountName(plan, '6061')).toBe('Achats non stockés (subdivision)');
    expect(accountName(plan, '9')).toBe('');
  });
});

describe('journal entries', () => {
  it('parses a solution and refuses an unbalanced one', () => {
    expect(sol).toHaveLength(2);
    expect(sol[1].lines[1].comptes).toEqual(['531', '53']);
    expect(parseArticles('607 | x | 100 |\n401 | y | | 90').error).toMatch(/déséquilibrée/);
    expect(parseArticles('607 | x | 100 | 100').error).toMatch(/OU/);
  });
  it('accepts the right entries in any order, with padded or alternative account numbers', () => {
    expect(gradeEntries(sol, [[L('401', '1500'), L('53', '', '1500')], [L('401', '', '1 500'), L('607000', '1 500')]]).ok).toBe(true);
  });
  it('ignores empty lines and empty articles', () => {
    expect(gradeEntries(sol, [[L('607', '1500'), L('401', '', '1500'), L('')], [], [L('401', '1500'), L('531', '', '1500')]]).ok).toBe(true);
  });
  it('explains what is wrong', () => {
    expect(gradeEntries(sol, [[L('607', '1500'), L('401', '', '1400')]]).why).toMatch(/déséquilibrée/);
    expect(gradeEntries(sol, [[L('607', '1500'), L('531', '', '1500')]]).why).toMatch(/401|manque/);
    expect(gradeEntries(sol, [[L('607', '1500'), L('512', '', '1500')]]).why).toMatch(/512/);
    expect(gradeEntries(sol, [[L('607', '', '1500'), L('401', '1500')], [L('401', '1500'), L('531', '', '1500')]]).why).toMatch(/côté/);
    expect(gradeEntries(sol, [[L('607', '1500'), L('401', '', '1500'), L('401', '1500'), L('531', '', '1500')]]).why).toMatch(/2 écritures/);
    expect(gradeEntries(sol, [[L('607', '1500'), L('401', '1500', '1500')]]).why).toMatch(/OU/);
    expect(gradeEntries(sol, [[L('', '1500')]]).why).toMatch(/numéro de compte/);
  });
  it('marks which articles are right', () => {
    const v = gradeEntries(sol, [[L('607', '1500'), L('401', '', '1500')], [L('401', '1500'), L('512', '', '1500')]]);
    expect(v.ok).toBe(false);
    expect(v.articleOk).toEqual([true, false]);
  });
});

describe('amounts to compute and items to classify', () => {
  it('reads fields with units and tolerances', () => {
    const { fields } = parseFields('Capital = 60 000 €\nTaux = 33,33 % ±0,01\nVariation (SI − SF) = -200');
    expect(fields.map((f) => [f.value, f.unit, f.tol])).toEqual([[60000, '€', 0.005], [33.33, '%', 0.01], [-200, '', 0.005]]);
    expect(gradeField(fields[0], '60000')).toBe(true);
    expect(gradeField(fields[0], '60 000 €')).toBe(true);
    expect(gradeField(fields[0], '6000')).toBe(false);
    expect(gradeField(fields[1], '33,33%')).toBe(true);
    expect(gradeField(fields[1], '33,3')).toBe(false);
    expect(gradeField(fields[2], '−200')).toBe(true);
    expect(parseFields('pas de valeur').error).toBeTruthy();
    const k = parseFields('Résultat = 240 K€').fields[0];
    expect([k.value, k.unit]).toEqual([240, 'K€']);
    expect(gradeField(k, '240 K€')).toBe(true);
    expect(gradeField(k, '240')).toBe(true);
  });
  it('reads items to classify', () => {
    const r = parseItems('Banque = Actif\nCapital = passif', ['Actif', 'Passif']);
    expect(r.items).toEqual([{ label: 'Banque', cat: 0 }, { label: 'Capital', cat: 1 }]);
    expect(parseItems('Banque = Charge\nX = Actif', ['Actif', 'Passif']).error).toMatch(/inconnue/);
  });
});
