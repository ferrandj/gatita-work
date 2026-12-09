/**
 * Course content model. Everything shown to the learner (explanations, exercises, answers) points to the exact place of
 * the course PDF it comes from (`Ref`), so it can always be checked against the book.
 */

/** A place in the course PDF. `page` is the page number printed in the book (it is also the page of the PDF file); 0 = no place (course without PDF). */
export interface Ref {
  page: number;
  /** Human label of the part of the course, e.g. "I. A. Le SELECT". */
  section: string;
  /** A few words exactly as written on that page: the viewer highlights the line(s) containing them. */
  anchor?: string;
  /** Another PDF of the course (key of `docs` in course.md, e.g. "ap" for a booklet of applications). */
  doc?: string;
}

/** Name of a sample database (file content/<matière>/<cours>/bases/<id>.sql). */
export type DbId = string;

interface ExBase {
  id: string;
  /** The question / instruction. Mini-markdown (see lib/md.tsx). */
  q: string;
  /** Explanation shown with the correction. Mini-markdown. */
  explain: string;
  ref: Ref;
  /** Other places to look at (the booklet, the homework, its correction…), shown with the correction. */
  see?: Ref[];
  /** 1 = découverte, 2 = application, 3 = examen */
  level?: 1 | 2 | 3;
}

/** Multiple choice: one or several right answers (`answer` is the index, or the list of indexes, of the right choices). */
export interface QcmEx extends ExBase { type: 'qcm'; choices: string[]; answer: number | number[] }

/** Put the pieces in the right order to build a query. `tokens` = the right order (plus optional `extra` distractors). */
export interface OrderEx extends ExBase { type: 'order'; tokens: string[]; extra?: string[]; alt?: string[][] }

/** Fill the blanks: `text` contains `{0}`, `{1}`… ; `bank` holds the words to choose from (right answers + distractors). */
export interface FillEx extends ExBase { type: 'fill'; text: string; answer: string[]; bank: string[] }

/** Type a query: it is run on a sample database and its result is compared with the result of `solution`. */
export interface SqlEx extends ExBase {
  type: 'sql';
  db: DbId;
  solution: string;
  /** For a query that changes the data (INSERT/UPDATE/DELETE): the query whose result must match after running it. */
  check?: string;
  /** The order of the rows matters (ORDER BY asked). */
  ordered?: boolean;
  hint?: string;
}

/** A worked exercise: the learner writes the answer on paper / in the box, then compares with the correction and says how it went. */
export interface OpenEx extends ExBase { type: 'open'; solution: string }

/**
 * Type a spreadsheet formula: it is computed in the sample sheet `feuille` (file feuilles/<id>.tab) in `cellule`,
 * then copied over `recopie` if given (to check the $), and in each test case of `essais` ("B4=P005", "A4=").
 */
export interface FormuleEx extends ExBase {
  type: 'formule';
  feuille: string;
  cellule: string;
  recopie?: string;
  onglet?: string;
  solution: string;
  essais?: string;
  hint?: string;
}

/** One line of a journal entry of the solution: accepted account numbers (first = shown), label, debit or credit. */
export interface EntryLine { comptes: string[]; libelle: string; debit: number; credit: number }

/**
 * Journal entries to write ("écritures au journal"): one or several articles; each one is compared with the solution
 * account by account (articles in any order, final zeros of account numbers ignored: 512000 = 512).
 */
export interface EcritureEx extends ExBase { type: 'ecriture'; articles: { label: string; lines: EntryLine[] }[]; hint?: string }

/** Amounts to compute: each field "label = value" is typed and compared (French number format accepted). */
export interface CalculEx extends ExBase { type: 'calcul'; fields: { label: string; value: number; unit: string; tol: number }[]; hint?: string }

/** Classify items into categories (actif / passif / charge / produit, emploi / ressource…). */
export interface ClasseEx extends ExBase { type: 'classe'; categories: string[]; items: { label: string; cat: number }[] }

export type Exercise = QcmEx | OrderEx | FillEx | SqlEx | OpenEx | FormuleEx | EcritureEx | CalculEx | ClasseEx;

export type Step = { kind: 'learn'; title: string; body: string; ref: Ref; see?: Ref[] } | { kind: 'ex'; ex: Exercise };

export interface Lesson { id: string; title: string; summary: string; steps: Step[] }

export interface Chapter {
  id: string;
  num: number;
  title: string;
  /** first page of the chapter in the book */
  page: number;
  lessons: Lesson[];
  /** exercises outside the guided lessons (training, past-exam style) */
  exercises: Exercise[];
  /** chapters without content yet are listed but not clickable */
  soon?: boolean;
}

/** Other PDFs of a course (booklet of applications…): `ref: ap:21 | …` points to page 21 of the PDF of key "ap". */
export interface CourseDoc { key: string; pdf: string; title: string }

/**
 * `pdf` is empty for a training course that has no PDF (« pdf: aucun » in course.md): its refs are then optional (page 0 =
 * no link). `label` replaces « Cours N » in the interface (e.g. « Entraînement SQL »).
 */
export interface Course { id: string; num: number; title: string; pdf: string; label?: string; docs?: CourseDoc[]; chapters: Chapter[] }

export interface Subject { id: string; title: string; short: string; color: string; icon: string; courses: Course[] }

/**
 * A sample database used to run the queries typed in the exercises. Its STRUCTURE is the one of the course; its ROWS
 * are invented for practice (unless the course gives some).
 */
export interface SampleDb { id: DbId; title: string; ref: { page: number; section: string }; schema: string; note?: string; sql: string }
