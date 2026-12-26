/** Domínios da prova CLF-C02 e seus pesos (somam 100). */
export type DomainId = 1 | 2 | 3 | 4;

export interface UlBlock {
  readonly t: 'ul';
  readonly items: readonly string[];
}
export interface TipBlock {
  readonly t: 'tip';
  readonly x: string;
}
export interface ExamBlock {
  readonly t: 'exam';
  readonly x: string;
}
export interface WarnBlock {
  readonly t: 'warn';
  readonly x: string;
}
export interface TableBlock {
  readonly t: 'table';
  readonly head: readonly string[];
  readonly rows: readonly (readonly string[])[];
}
export interface ImgBlock {
  readonly t: 'img';
  readonly src: string;
  readonly cap: string;
}

/** Bloco de lição: texto simples (com `**negrito**`) ou um bloco tipado. */
export type Block = string | UlBlock | TipBlock | ExamBlock | WarnBlock | TableBlock | ImgBlock;

export type FlowNodeKind =
  | 'laptop'
  | 'globe'
  | 'ec2'
  | 'user'
  | 'building'
  | 'lb'
  | 'cloud'
  | 'doc'
  | 'db'
  | 'chart'
  | 'bell'
  | 'mail'
  | 'queue'
  | 'bucket'
  | 'fn'
  | 'box'
  | 'gear'
  | 'router'
  | 'shield'
  | 'lock'
  | 'server'
  | 'plug'
  | 'tag'
  | 'brain'
  | 'eye'
  | 'key'
  | 'coin';

export interface FlowNode {
  readonly id: string;
  /** Rótulo, até ~15 caracteres. */
  readonly l: string;
  /** Subtítulo, até ~22 caracteres. */
  readonly s?: string;
  readonly k: FlowNodeKind;
  readonly x: number;
  readonly y: number;
}

export interface FlowGroup {
  readonly l: string;
  readonly x: number;
  readonly y: number;
  readonly w: number;
  readonly h: number;
}

export interface FlowStep {
  readonly t: string;
  readonly on?: readonly string[];
  /** Setas ativas no passo: `[de, para, rótulo]`. */
  readonly go?: readonly (readonly [de: string, para: string, rotulo?: string])[];
  readonly bad?: readonly string[];
  /** Índices dos grupos destacados. */
  readonly grp?: readonly number[];
}

export interface Flow {
  readonly title: string;
  readonly w?: number;
  readonly h: number;
  readonly groups?: readonly FlowGroup[];
  readonly nodes: readonly FlowNode[];
  readonly links: readonly (readonly [string, string])[];
  readonly steps: readonly FlowStep[];
}

export interface ClassifyGame {
  readonly t: 'classify';
  readonly title: string;
  readonly buckets: readonly string[];
  /** `[texto, índice do balde correto]`. */
  readonly items: readonly (readonly [string, number])[];
}
export interface MatchGame {
  readonly t: 'match';
  readonly title: string;
  readonly pairs: readonly (readonly [string, string])[];
}
export interface OrderGame {
  readonly t: 'order';
  readonly title: string;
  /** Já na ordem correta. */
  readonly items: readonly string[];
}
export type Game = ClassifyGame | MatchGame | OrderGame;

/** Questão de quiz (módulo, check de lição). `a` é um índice (única) ou uma lista (múltipla). */
export interface ModuleQuestion {
  readonly q: string;
  readonly o: readonly string[];
  readonly a: number | readonly number[];
  readonly e: string;
  /** Domínio, quando diferente do domínio do módulo. */
  readonly d?: DomainId;
}

export type Term = readonly [termo: string, definicao: string];

export interface Lesson {
  readonly id: string;
  readonly title: string;
  readonly goal: string;
  readonly blocks: readonly Block[];
  /** Fluxo único (formato antigo). Fluxos extras o trocam por `flows`. */
  readonly flow?: Flow;
  readonly flows?: readonly Flow[];
  readonly game: Game;
  readonly check?: readonly ModuleQuestion[];
  readonly terms: readonly Term[];
}

export interface Module {
  readonly id: string;
  readonly n: number;
  readonly domain: DomainId;
  readonly title: string;
  readonly sub: string;
  readonly blurb: string;
  readonly lessons: readonly Lesson[];
  readonly quiz?: readonly ModuleQuestion[];
}

export interface BlockInsert {
  /** Posição final do bloco na lista mesclada. */
  readonly at: number;
  readonly block: Block;
}

export interface FlowPatch {
  readonly module: string;
  readonly lesson: string;
  readonly flows: readonly Flow[];
  readonly blockInserts?: readonly BlockInsert[];
}

export interface LessonAddition {
  readonly module: string;
  readonly lesson: Lesson;
}

export interface GlossaryTerm {
  /** Nome */
  readonly n: string;
  /** Categoria */
  readonly c: GlossaryCategory;
  /** O que é */
  readonly d: string;
  /** Quando usar (pista de prova) */
  readonly u: string;
  /** Módulo de referência */
  readonly m: number;
}

export const GLOSSARY_CATEGORIES = [
  'Computação',
  'Contêineres',
  'Integração',
  'Rede',
  'Gerenciamento',
  'Armazenamento',
  'Migração',
  'Banco de dados',
  'IA/ML',
  'Analytics',
  'Segurança',
  'Governança',
  'Custos',
] as const;
export type GlossaryCategory = (typeof GLOSSARY_CATEGORIES)[number];

interface QuestionBase {
  /** Chave estável: `bk<n>` (banco) ou `mX-qN` (módulo). Usada pelo treino de pontos fracos. */
  readonly key: string;
  /** `'bank'` ou o id do módulo. */
  readonly mod: string;
  readonly d: DomainId;
  /** Tópico (só no banco). */
  readonly t?: string;
  readonly q: string;
  readonly o: readonly string[];
  readonly e: string;
}
export interface SingleQuestion extends QuestionBase {
  readonly a: number;
}
export interface MultiQuestion extends QuestionBase {
  readonly a: readonly number[];
}
export type Question = SingleQuestion | MultiQuestion;

export interface BankEntry {
  readonly key: string;
  readonly d: DomainId;
  readonly t: string;
  readonly q: string;
  readonly o: readonly string[];
  readonly a: number | readonly number[];
  readonly e: string;
}
