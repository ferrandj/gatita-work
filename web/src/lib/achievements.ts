import { allExercises, allLessons, allChapters, chapterExercises, courseExercises, getSubjects, subjectExercises } from '../content';
import type { Exercise } from '../content/types';
import { dayOf, dayStreaks, solved, type Data } from './progress';

/**
 * Achievements ("succès"). Each family has tiers; each tier is a medal whose metal grows with the tier.
 * Unlocking is permanent: the day is saved in `data.ach` and nothing ever removes it.
 */

export interface Stats {
  lessonsDone: number; lessonsTotal: number; perfect: number;
  solved: number; exTotal: number; sqlSolved: number; sqlTotal: number; fxSolved: number; fxTotal: number; jrSolved: number; jrTotal: number;
  chaptersMastered: number; chaptersTotal: number;
  bestRun: number; bestDays: number; currentDays: number;
  random: number; pdf: number; answers: number;
  /** subjects where at least one exercise is solved */
  subjectsTried: number; subjectsTotal: number;
}

export function computeStats(d: Data, today = dayOf()): Stats {
  const exs = allExercises(), lessons = allLessons();
  const chapters = allChapters().filter((c) => !c.soon && chapterExercises(c).length);
  const sql = exs.filter((e) => e.type === 'sql');
  const fx = exs.filter((e) => e.type === 'formule');
  const jr = exs.filter((e) => e.type === 'ecriture');
  const ds = dayStreaks(Object.keys(d.days), today);
  return {
    lessonsDone: lessons.filter((l) => d.lessons[l.id]).length, lessonsTotal: lessons.length,
    perfect: lessons.filter((l) => d.lessons[l.id]?.perfect).length,
    solved: exs.filter((e) => solved(d, e.id)).length, exTotal: exs.length,
    sqlSolved: sql.filter((e) => solved(d, e.id)).length, sqlTotal: sql.length,
    fxSolved: fx.filter((e) => solved(d, e.id)).length, fxTotal: fx.length,
    jrSolved: jr.filter((e) => solved(d, e.id)).length, jrTotal: jr.length,
    chaptersMastered: chapters.filter((c) => chapterExercises(c).every((e) => solved(d, e.id))).length, chaptersTotal: chapters.length,
    bestRun: d.counters.bestRun, bestDays: ds.best, currentDays: ds.current,
    random: d.counters.random, pdf: d.counters.pdf,
    answers: Object.values(d.days).reduce((n, v) => n + v, 0),
    subjectsTried: getSubjects().filter((x) => subjectExercises(x).some((e) => solved(d, e.id))).length,
    subjectsTotal: getSubjects().filter((x) => subjectExercises(x).length).length
  };
}

export interface Def {
  id: string; family: string; famName: string; icon: string; color: string;
  /** section of the trophy page: « Général », « Types d’exercices » or the subject’s title */
  group: string;
  n: number; value: number; rank: number; label: string; title: string; desc: string; met: boolean;
}

const LADDER = [1, 2, 3, 5, 7, 10, 15, 20, 25, 30, 40, 50, 75, 100, 150, 200];
/** 1, 2, 3, 5, 7, 10… up to `max`, ending exactly on it ("tout fait"). */
export function ladder(max: number, from: number[] = LADDER): number[] {
  if (max < 1) return [];
  const t = from.filter((n) => n < max);
  t.push(max);
  return t;
}
/** Metal of tier i out of count: the last tier is always the top one (0 bronze … 4 diamant). */
export const rankOf = (i: number, count: number): number => (count <= 1 ? 2 : Math.round((i * 4) / (count - 1)));

interface Family {
  key: string; name: string; icon: string; color: string; tiers: number[]; value: number;
  title: (n: number, last: boolean) => string; desc: (n: number) => string; label?: (n: number) => string;
  /** the last tier means "everything done" (its title says so) */
  full?: boolean;
  group?: string;
}

const nSolved = (d: Data, xs: Exercise[]): number => xs.filter((e) => solved(d, e.id)).length;

/** Families of one exercise type (classements, calculs…), created only when the content has some. */
function typeFamilies(d: Data): Family[] {
  const kinds: { type: Exercise['type']; key: string; name: string; icon: string; color: string; one: string; many: string; top: string; verb: string }[] = [
    { type: 'qcm', key: 'qcm', name: 'QCM', icon: '☑️', color: '#3D7BD9', one: 'Premier QCM juste', many: 'QCM justes', top: 'Reine des QCM', verb: 'Réponds juste à' },
    { type: 'classe', key: 'classe', name: 'Classements', icon: '🗂️', color: '#2E8B7A', one: 'Premier classement juste', many: 'classements justes', top: 'Reine du rangement', verb: 'Range sans erreur' },
    { type: 'order', key: 'order', name: 'Remettre dans l’ordre', icon: '🔢', color: '#B5651D', one: 'Premier ordre juste', many: 'ordres justes', top: 'Reine de l’ordre', verb: 'Remets dans le bon ordre' },
    { type: 'fill', key: 'fill', name: 'Textes à trous', icon: '🧩', color: '#8E5BB5', one: 'Premier texte complété', many: 'textes complétés', top: 'Reine des trous', verb: 'Complète sans erreur' },
    { type: 'calcul', key: 'calcul', name: 'Calculs', icon: '🧮', color: '#B23A48', one: 'Premier calcul juste', many: 'calculs justes', top: 'Reine du calcul', verb: 'Trouve le bon résultat à' },
    { type: 'open', key: 'open', name: 'Questions rédigées', icon: '✍️', color: '#5A6B2F', one: 'Première question rédigée', many: 'questions rédigées', top: 'Plume d’or', verb: 'Réussis' }
  ];
  const exs = allExercises();
  return kinds.flatMap((k) => {
    const xs = exs.filter((e) => e.type === k.type);
    if (!xs.length) return [];
    return [{ group: 'Types d’exercices', key: k.key, name: k.name, icon: k.icon, color: k.color, full: true, tiers: ladder(xs.length, [1, 5, 10, 25, 50, 100, 150, 200]), value: nSolved(d, xs),
      title: (n: number, last: boolean) => (last ? k.top : n === 1 ? k.one : `${n} ${k.many}`), desc: (n: number) => `${k.verb} ${n} exercice(s) de ce type.` }];
  });
}

/**
 * Families generated from the content itself: one per course (exercises), one per subject (chapters mastered) and one
 * per graded paper (« Devoir… » chapter). A new subject, course or devoir brings its own medals with no code to write.
 */
function contentFamilies(d: Data): Family[] {
  const out: Family[] = [];
  for (const s of getSubjects()) {
    const chapters = s.courses.flatMap((c) => c.chapters).filter((c) => chapterExercises(c).length);
    for (const c of s.courses) {
      const xs = courseExercises(c);
      if (!xs.length) continue;
      const cl = c.label ? c.label.toLowerCase() : `cours ${c.num}`;
      const nm = c.label ? `${s.short} · ${c.label}` : `${s.short} · cours ${c.num}`;
      out.push({ group: s.title, key: `c-${c.id}`, name: nm, icon: s.icon, color: s.color, full: true, tiers: ladder(xs.length, [1, 10, 25, 50, 100, 200, 300]), value: nSolved(d, xs),
        title: (n, last) => (last ? `${nm} : tout réussi !` : n === 1 ? `Premier pas en ${s.short} (${cl})` : `${n} exercices en ${s.short} (${cl})`),
        desc: (n) => `Réussis ${n} exercice(s) ${c.label ? `de « ${c.label} »` : `du cours ${c.num}`} de ${s.title} : « ${c.title} ».` });
      for (const ch of c.chapters) {
        if (!/^devoir/i.test(ch.title)) continue;
        const dx = chapterExercises(ch);
        if (!dx.length) continue;
        out.push({ group: s.title, key: `dv-${ch.id}`, name: `${s.short} · cours ${c.num} · ${ch.title.replace(/\s*\(.*\)$/, '')}`, icon: '📝', color: s.color, tiers: [1, dx.length].filter((n, i, a) => a.indexOf(n) === i), value: nSolved(d, dx),
          title: (n) => (n === dx.length ? `${ch.title.replace(/\s*\(.*\)$/, '')} réussi (${s.short}, cours ${c.num})` : `${ch.title.replace(/\s*\(.*\)$/, '')} entamé (${s.short}, cours ${c.num})`),
          desc: (n) => (n === dx.length ? `Réussis toutes les questions du chapitre « ${ch.title} ».` : 'Réussis une première question du devoir.') });
      }
    }
    if (chapters.length) out.push({ group: s.title, key: `s-${s.id}`, name: `${s.title} : chapitres maîtrisés`, icon: '🎓', color: s.color, full: true,
      tiers: ladder(chapters.length), value: chapters.filter((c) => chapterExercises(c).every((e) => solved(d, e.id))).length,
      title: (n, last) => (last ? `Maîtresse en ${s.short}` : n === 1 ? `Premier chapitre maîtrisé en ${s.short}` : `${n} chapitres maîtrisés en ${s.short}`),
      desc: () => `Réussis tous les exercices d’un chapitre de ${s.title}.` });
  }
  return out;
}

export function buildDefs(d: Data): { defs: Def[]; stats: Stats } {
  const s = computeStats(d);
  const fams: Family[] = [
    { key: 'lessons', full: true, name: 'Leçons terminées', icon: '📘', color: '#7B4FE0', tiers: ladder(s.lessonsTotal), value: s.lessonsDone,
      title: (n, last) => (last ? 'Toutes les leçons !' : n === 1 ? 'Première leçon' : `${n} leçons`), desc: (n) => `Termine ${n} leçon(s) du parcours.` },
    { key: 'perfect', name: 'Sans faute', icon: '⭐', color: '#E0A100', tiers: [1, 3, 5, 10, 15], value: s.perfect,
      title: (n) => (n === 1 ? 'Leçon parfaite' : `${n} leçons parfaites`), desc: (n) => `Termine ${n} leçon(s) sans aucune erreur.` },
    { key: 'solved', full: true, name: 'Exercices réussis', icon: '✅', color: '#1E8A4C', tiers: ladder(s.exTotal, [1, 5, 10, 25, 50, 75, 100, 150]), value: s.solved,
      title: (n, last) => (last ? 'Tous les exercices !' : n === 1 ? 'Premier exercice réussi' : `${n} exercices réussis`), desc: (n) => `Réussis ${n} exercice(s) différent(s).` },
    { key: 'sql', full: true, name: 'Requêtes SQL', icon: '🐱‍💻', color: '#0F7C8C', tiers: ladder(s.sqlTotal, [1, 3, 5, 10, 20, 30, 45]), value: s.sqlSolved,
      title: (n, last) => (last ? 'Reine du SQL' : n === 1 ? 'Première requête juste' : `${n} requêtes justes`), desc: (n) => `Écris ${n} requête(s) SQL qui donnent le bon résultat.` },
    { key: 'fx', full: true, name: 'Formules de tableur', icon: '📊', color: '#1E7A3C', tiers: ladder(s.fxTotal, [1, 3, 5, 10, 20, 30, 50, 75]), value: s.fxSolved,
      title: (n, last) => (last ? 'Reine du tableur' : n === 1 ? 'Première formule juste' : `${n} formules justes`), desc: (n) => `Écris ${n} formule(s) de tableur qui donnent le bon résultat.` },
    { key: 'jr', full: true, name: 'Écritures au journal', icon: '🧾', color: '#8A3FB5', tiers: ladder(s.jrTotal, [1, 3, 5, 10, 20, 30, 50, 75]), value: s.jrSolved,
      title: (n, last) => (last ? 'Reine de la partie double' : n === 1 ? 'Première écriture juste' : `${n} écritures justes`), desc: (n) => `Passe ${n} écriture(s) au journal sans erreur.` },
    { key: 'run', name: 'Sans se tromper', icon: '🔥', color: '#E8692A', tiers: [3, 5, 10, 15, 25, 40], value: s.bestRun,
      title: (n) => `${n} bonnes réponses d’affilée`, desc: (n) => `Enchaîne ${n} bonnes réponses sans erreur.` },
    { key: 'days', name: 'Régularité', icon: '📅', color: '#C2255C', tiers: [2, 3, 5, 7, 14, 21, 30], value: s.bestDays,
      title: (n) => `${n} jours de suite`, desc: (n) => `Révise ${n} jours d’affilée (au moins une réponse par jour).`, label: (n) => n + 'j' },
    { key: 'chapters', full: true, name: 'Chapitres maîtrisés', icon: '🏆', color: '#9A6200', tiers: ladder(s.chaptersTotal), value: s.chaptersMastered,
      title: (n, last) => (last ? 'Tous les chapitres maîtrisés' : n === 1 ? 'Premier chapitre maîtrisé' : `${n} chapitres maîtrisés`), desc: () => 'Réussis tous les exercices d’un chapitre.' },
    { key: 'random', name: 'Au hasard', icon: '🎲', color: '#5B6BD6', tiers: [1, 3, 5, 10, 25], value: s.random,
      title: (n) => (n === 1 ? 'Première série au hasard' : `${n} séries au hasard`), desc: (n) => `Termine ${n} série(s) d’exercices au hasard.` },
    { key: 'pdf', name: 'Retour au livre', icon: '📖', color: '#6B4F2A', tiers: [1, 5, 10, 25, 50], value: s.pdf,
      title: (n) => (n === 1 ? 'Première visite du cours' : `${n} visites du cours`), desc: (n) => `Ouvre ${n} fois le passage du cours (lien 📖).` },
    ...(s.subjectsTotal > 1 ? [{ key: 'tour', name: 'Tour des matières', icon: '🧭', color: '#2F6F9F', full: true, tiers: ladder(s.subjectsTotal), value: s.subjectsTried,
      title: (n: number, last: boolean) => (last ? 'Touche-à-tout' : n === 1 ? 'Une matière commencée' : `${n} matières commencées`),
      desc: (n: number) => `Réussis au moins un exercice dans ${n} matière(s) différente(s).` }] : []),
    ...typeFamilies(d),
    ...contentFamilies(d)
  ];
  const defs: Def[] = [];
  for (const f of fams) f.tiers.forEach((n, i) => defs.push({
    id: `${f.key}:${n}`, family: f.key, famName: f.name, group: f.group || 'Général', icon: f.icon, color: f.color, n, value: f.value,
    rank: rankOf(i, f.tiers.length), label: f.label ? f.label(n) : String(n),
    title: f.title(n, i === f.tiers.length - 1 && f.tiers.length > 1 && !!f.full),
    desc: f.desc(n), met: f.value >= n
  }));
  return { defs, stats: s };
}

/** Achievements met now and not yet recorded. */
export const newlyMet = (defs: Def[], d: Data): Def[] => defs.filter((x) => x.met && !d.ach[x.id]);

export const METALS = ['Bronze', 'Argent', 'Or', 'Platine', 'Diamant'];
