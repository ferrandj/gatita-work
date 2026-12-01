import { describe, expect, it } from 'vitest';
import { display, gradeFormula, parseConstant, parseFormula, parseSheetFile, shiftFormula, toSerial, Workbook, isErr } from './tableur';

const book = (cells: Record<string, string>, names: Record<string, string> = {}): Workbook => {
  const lines = Object.entries(cells).map(([a, v]) => `${a}: ${v}`);
  const nm = Object.entries(names).map(([n, a]) => `-- nom: ${n} = ${a}`);
  return parseSheetFile('t', [...nm, ...lines].join('\n')).book;
};
const ev = (b: Workbook, f: string, at = 'Z99', origin = at): unknown => {
  const v = b.evalAt(f, 'Feuil1', at, origin);
  return isErr(v) ? v.code : v;
};

describe('constants typed in cells', () => {
  it('reads French numbers, percentages, euros, dates and booleans', () => {
    expect(parseConstant('12,5').value).toBe(12.5);
    expect(parseConstant('1 149,00 €')).toMatchObject({ value: 1149, format: 'eur' });
    expect(parseConstant('50,0%')).toMatchObject({ value: 0.5, format: 'pct', decimals: 1 });
    expect(parseConstant('23/03/2020').value).toBe(toSerial(2020, 3, 23));
    expect(parseConstant('VRAI').value).toBe(true);
    expect(parseConstant('REF001').value).toBe('REF001');
    expect(parseConstant("'0601").value).toBe('0601');
  });
  it('dates follow the 1900 system of the course (1 = 01/01/1900)', () => {
    expect(toSerial(1900, 1, 10)).toBe(10);
    expect(toSerial(2100, 12, 31)).toBe(73415);
  });
});

describe('formulas of the course', () => {
  it('references relative, absolute and mixed when copied (applications 1 to 3)', () => {
    expect(shiftFormula('=C5*D4', 1, 0)).toBe('=C6*D5');
    expect(shiftFormula('=C5*$D$4', 3, 0)).toBe('=C8*$D$4');
    expect(shiftFormula('=$C6*D$4', 2, 1)).toBe('=$C8*E$4');
    expect(shiftFormula('=A$1', 0, 1)).toBe('=B$1');
    expect(shiftFormula('=$A1', 4, 3)).toBe('=$A5');
    expect(shiftFormula('=SI(A4="B4";1;0)', 1, 0)).toBe('=SI(A5="B4";1;0)');
    const b = book({ B2: '19,6%', C2: '20%', A4: '15,9', A5: '45,5', B4: '1', B5: '5' });
    expect(ev(b, '=A4*B4*(1+$B$2)', 'D5', 'D4')).toBeCloseTo(45.5 * 5 * 1.196);
    expect(ev(b, '=$A4*$B4*(1+B$2)', 'E4', 'D4')).toBeCloseTo(15.9 * 1.2);
  });

  it('arithmetic, rounding and statistics', () => {
    const b = book({ K13: '249,5', K14: '600', H13: '499', H14: '650' });
    expect(ev(b, '=SOMME(K13:K21)')).toBe(849.5);
    expect(ev(b, '=MOYENNE(K13:K21)')).toBe(424.75);
    expect(ev(b, '=ARRONDI(MOYENNE(K13:K21);0)')).toBe(425);
    expect(ev(b, '=ARRONDI(424,75;-1)')).toBe(420);
    expect(ev(b, '=ARRONDI(10,5;0)')).toBe(11);
    expect(ev(b, '=ARRONDI.INF(10,9;0)')).toBe(10);
    expect(ev(b, '=ARRONDI.SUP(10,1;0)')).toBe(11);
    expect(ev(b, '=ARRONDI(2,675;2)')).toBe(2.68);
    expect(ev(b, '=MIN(K13:K21)')).toBe(249.5);
    expect(ev(b, '=MAX(K13:K21)')).toBe(600);
    expect(ev(b, '=NB(H13:H21)')).toBe(2);
    expect(ev(b, '=SOMME(H13;H14;H15)')).toBe(1149);
    expect(ev(b, '=1/0')).toBe('#DIV/0!');
    expect(ev(b, '=SOMM(K13:K14)')).toBe('#NOM?');
  });

  it('logical functions (application 3)', () => {
    const b = book({ A4: '15,9', B3: '2000', C3: 'Bon', D7: '9', E7: '280,3' });
    expect(ev(b, '=ET(A4>=12;A4<=16)')).toBe(true);
    expect(ev(b, '=OU(D7>10;E7>250)')).toBe(true);
    expect(ev(b, '=SI(OU(D7>10;E7>250);"Gratuit";E7*0,02)')).toBe('Gratuit');
    expect(ev(b, '=SI(C3="Excellent";B3*20%;SI(C3="Bon";B3*10%;SI(C3="Moyen";B3*5%;0)))')).toBe(200);
    expect(ev(b, '=SI(A3=2;OUI;NON)')).toBe('#NOM?');
  });

  it('lookups: RECHERCHEV exact and approximate, nested, RECHERCHEH, INDEX/EQUIV, RECHERCHEX', () => {
    const b = parseSheetFile('t', `-- nom: Type_client = A10:D13
-- nom: Bareme_remise = A18:F23
-- nom: Tranche = H4:I8
@A10
A | Artisan | Comptant | 2
C | Commerçant | Fin de mois | 3
GC | Entreprise Grand compte | 30 j fin de mois | 4
P | Particulier | Comptant | 1
@A18
0 | 999,99 | 0% | 1% | 1% | 1%
1000 | 2999,99 | 2% | 3% | 2,5% | 4%
3000 | 4999,99 | 4% | 5% | 4,5% | 6%
5000 | 6999,99 | 6% | 7% | 6,5% | 8%
7000 | 8999,99 | 8% | 9% | 8,5% | 10%
9000 |  | 10% | 13% | 10% | 14%
@H4
1 | 50%
2 | 40%
3 | 30%
4 | 20%
5 | 10%
B3: C
B4: 4500
E13: 1
E14: 4
E16: 9`).book;
    expect(ev(b, '=RECHERCHEV(B3;Type_client;4;FAUX)')).toBe(3);
    expect(ev(b, '=RECHERCHEV(B4;Bareme_remise;RECHERCHEV(B3;Type_client;4;FAUX)+2;VRAI)')).toBeCloseTo(0.045);
    expect(ev(b, '=RECHERCHEV(E13;Tranche;2;FAUX)')).toBe(0.5);
    expect(ev(b, '=RECHERCHEV(E15;Tranche;2;FAUX)')).toBe('#N/A');
    expect(ev(b, '=SIERREUR(RECHERCHEV(E16;Tranche;2;FAUX);"tranche erronée")')).toBe('tranche erronée');
    expect(ev(b, '=SI(ESTVIDE(E15);"";RECHERCHEV(E15;Tranche;2;FAUX))')).toBe('');
    expect(ev(b, '=SI(ESTNA(RECHERCHEV(E16;Tranche;2;FAUX));"tranche non trouvée";RECHERCHEV(E16;Tranche;2;FAUX))')).toBe('tranche non trouvée');
    expect(ev(b, '=INDEX(Tranche;3;2)')).toBe(0.3);
    expect(ev(b, '=RANG(I4;I4:I8)')).toBe(1);
    expect(ev(b, '=RECHERCHEV(B3;Type_client;5;FAUX)')).toBe('#REF!');

    const n = parseSheetFile('t', `-- nom: Notes = C4:E7
@B3
 | Anglais | Français | Mathématiques
Albertine | 12 | 14 | 16
Bernard | 14 | 11 | 16
Charles | 9 | 10 | 11
Denise | 14 | 18 | 10
C9: Bernard
C10: Mathématiques`).book;
    expect(ev(n, '=INDEX(Notes;EQUIV(C9;B4:B7;0);EQUIV(C10;C3:E3;0))')).toBe(16);

    const t = parseSheetFile('t', `-- nom: Tarif = D5:F8
-- nom: Types = D4:F4
@C4
 | Compact | Berline | Minibus
50 | 35,28 | 45,04 | 61,95
200 | 43,57 | 55,16 | 75,3
500 | 51,11 | 65,35 | 85,73
800 | 61,78 | 83,37 | 108,71
D10: Compact
D11: 220`).book;
    expect(ev(t, '=INDEX(Tarif;EQUIV(D11;C5:C8;1);EQUIV(D10;Types;0))')).toBe(43.57);

    const p = parseSheetFile('t', `@A1
Produit | Libellé | Prix | Durée Vie
P001 | Ecran 15' | 120 € | 3 ans
F004 | Ecran 18' | 180 € | 2ans
P003 | Ecran 21' | 240 € | 4ans
B7: P001
B9: P005
B10: F*`).book;
    expect(ev(p, '=RECHERCHEX(B7;A2:A4;D2:D4)')).toBe('3 ans');
    expect(ev(p, '=RECHERCHEX(B9;A2:A4;B2:B4;"erreur de saisie du code")')).toBe('erreur de saisie du code');
    expect(ev(p, '=RECHERCHEX(B10;A2:A4;C2:C4;;2)')).toBe(180);
    expect(ev(p, '=RECHERCHEH("Prix";A1:D4;3;FAUX)')).toBe(180);
  });

  it('conditional sums and counts (application 4 and 6)', () => {
    const b = parseSheetFile('t', `-- nom: Note_anglais = C13:C16
-- nom: Note_espagnol = D13:D16
-- nom: Taux_assiduité = E13:E16
-- nom: Salaire_mensuel = F13:F16
@C13
17 | 15 | 92% | 2280
10 | 11 | 50% | 2970
16 | 10 | 100% | 2110
11 | 14 | 85% | 2790
@F20
Limoges | 249,5
Orléans | 600
Limoges | 100
M20: Limoges`).book;
    expect(ev(b, '=NB.SI.ENS(Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")')).toBe(2);
    expect(ev(b, '=SOMME.SI.ENS(Salaire_mensuel;Note_anglais;">=12";Note_espagnol;">=10";Taux_assiduité;">=80%")*10%')).toBeCloseTo(439);
    expect(ev(b, '=MIN.SI.ENS(Salaire_mensuel;Note_anglais;">=12";Taux_assiduité;">=80%")')).toBe(2110);
    expect(ev(b, '=MOYENNE.SI(Note_anglais;">12")')).toBe(16.5);
    expect(ev(b, '=SOMME.SI($F$20:$F$22;M20;$G$20:$G$22)')).toBe(349.5);
    expect(ev(b, '=NB.SI(F20:F22;"Limoges")')).toBe(2);
    expect(ev(b, '=NB.SI(F20:F22;"L*")')).toBe(2);
  });

  it('dates, times, text', () => {
    const b = book({ A1: '15/03/2024', A2: '24/04/2024', A12: '01/04/2024 13:37:11', H11: '82,32' });
    expect(ev(b, '=JOURS(A2;A1)')).toBe(40);
    expect(ev(b, '=A2-A1')).toBe(40);
    expect(ev(b, '=MOIS(A1)')).toBe(3);
    expect(ev(b, '=JOUR(A1)')).toBe(15);
    expect(ev(b, '=ANNEE(A1)')).toBe(2024);
    expect(ev(b, '=HEURE(A12)')).toBe(13);
    expect(ev(b, '=MINUTE(A12)')).toBe(37);
    expect(ev(b, '=SECONDE(A12)')).toBe(11);
    expect(ev(b, '=JOURSEM(A12)')).toBe(2);
    expect(ev(b, '=JOURSEM(A12;2)')).toBe(1);
    expect(ev(b, '=SI(H11>=100;"Montant atteint";"Il manque "&100-H11&" €")')).toBe('Il manque 17,68 €');
    expect(ev(b, '=CONCATENER("Hello";" ";"World")')).toBe('Hello World');
  });

  it('DECALER and NBVAL make dynamic ranges', () => {
    const b = book({ B1: 'Ventes', B2: '10', B3: '20', B4: '30', B5: '40', B6: '50' });
    expect(ev(b, '=SOMME(DECALER(B2;0;0;NBVAL(B:B)-1;1))')).toBe(150);
    expect(ev(b, '=SOMME(DECALER(B2;NBVAL(B:B)-4;0;3;1))')).toBe(120);
  });

  it('formulas in the sheet are computed, other sheets and workbook prefixes work', () => {
    const f = parseSheetFile('t', `-- nom: Salaries = Salaries!A2:C4
-- nom: TVA_taux_normal = Param!B1
== Devis
A4: S02
D4: 10
E4: 3
F4: =D4*E4
== Salaries
@A2
S01 | Dupont | 12000
S02 | Martin | 15000
S03 | Durand | 9000
== Param
B1: 20%`).book;
    expect(f.evalAt('=RECHERCHEV(A4;Salaries!$A$2:$C$4;2;FAUX)', 'Devis', 'B4')).toBe('Martin');
    expect(f.evalAt("=F4*'Données AKI.xlsm'!TVA_taux_normal", 'Devis', 'F5')).toBe(6);
    expect(f.evalAt('=RECHERCHEV(A4;Salaries;3;FAUX)', 'Devis', 'C4')).toBe(15000);
  });

  it('syntax errors are explained', () => {
    expect(() => parseFormula('=SOMME(A1:A3')).toThrow(/attendu/);
    expect(() => parseFormula('=SI(A1>2;"oui)')).toThrow(/Guillemet/);
  });

  it('displays values the French way', () => {
    expect(display(1149, 'eur')).toBe('1 149,00 €');
    expect(display(0.5, 'pct', 1)).toBe('50,0 %');
    expect(display(17.680000000000007)).toBe('17,68');
    expect(display(toSerial(2012, 7, 1), 'date')).toBe('01/07/2012');
  });
});

describe('grading a typed formula', () => {
  const file = parseSheetFile('tva', `-- title: TVA
@C3
H.T. | T.V.A.
 | 20%
5 |
10 |
14 |
21 | `);
  it('accepts a formula that gives the right values once copied', () => {
    const g = gradeFormula(file, undefined, 'D5', 'D5:D8', '=C5*$D$4', '=C5*D$4');
    expect(g.ok).toBe(true);
    expect(g.checks).toHaveLength(4);
  });
  it('refuses a formula right in the first cell only, and says why', () => {
    const g = gradeFormula(file, undefined, 'D5', 'D5:D8', '=C5*$D$4', '=C5*D4');
    expect(g.ok).toBe(false);
    expect(g.why).toMatch(/recopiée|\$/);
    expect(g.checks[1].formula).toBe('=C6*D5');
  });
  it('requires the = sign and known functions', () => {
    expect(gradeFormula(file, undefined, 'D5', undefined, '=C5*$D$4', 'C5*$D$4').why).toMatch(/signe =/);
    expect(gradeFormula(file, undefined, 'D5', undefined, '=C5*$D$4', '=SOMM(C5)').why).toMatch(/inconnue/);
  });
  it('runs the test scenarios', () => {
    const f = parseSheetFile('s', `@A1\nP1 | Stylo\nB5: P1`);
    const sol = '=SI(ESTVIDE(B5);"";SIERREUR(RECHERCHEV(B5;$A$1:$B$1;2;FAUX);"Erreur référence"))';
    expect(gradeFormula(f, undefined, 'C5', undefined, sol, sol, 'B5=\nB5=ZZ').ok).toBe(true);
    const g = gradeFormula(f, undefined, 'C5', undefined, sol, '=RECHERCHEV(B5;$A$1:$B$1;2;FAUX)', 'B5=\nB5=ZZ');
    expect(g.ok).toBe(false);
    expect(g.why).toMatch(/essai/);
  });
});
