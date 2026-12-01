import data from "../data/catalog.json";

export type Role = "DS" | "MLE" | "AIE" | "FS";
export interface Category { id: string; name: string; desc: string }
export interface Topic {
  cat: string; slug: string; title: string; level: 2 | 3; roles: Role[]; weeks: string;
  what: string; why: string; oss: string; tags: string[]; core?: boolean;
}

export const categories = data.categories as Category[];
export const topics = data.topics as Topic[];

export const ROLE_NAMES: Record<Role, string> = { DS: "Data Scientist", MLE: "ML Engineer", AIE: "AI Engineer", FS: "Full-stack / Web Engineer" };
export const levelName = (level: number) => (level === 3 ? "Advanced" : "Intermediate");

export const topicsIn = (catId: string) => topics.filter((t) => t.cat === catId);
export const categoryOf = (catId: string) => categories.find((c) => c.id === catId)!;
export const projectHref = (t: Topic) => `/projects/${t.cat}/${t.slug}/`;

export const TEMPLATES = [
  { file: "PROJECT_CHECKLIST.md", name: "Project Checklist", desc: "The definition of “done” for every project." },
  { file: "PRD_TEMPLATE.md", name: "PRD", desc: "Problem, users, success metrics and scope before coding." },
  { file: "EXPERIMENT_LOG.md", name: "Experiment Log", desc: "Record every experiment, including the failures." },
  { file: "EVAL_REPORT.md", name: "Eval Report", desc: "Results summary, per-segment analysis and error analysis." },
  { file: "MODEL_CARD.md", name: "Model Card", desc: "For projects that produce a model." },
  { file: "ADR_TEMPLATE.md", name: "ADR", desc: "Technical decisions and the reasoning behind them." },
  { file: "CASE_STUDY.md", name: "Case Study", desc: "Blog skeleton for after the project is done." },
  { file: "REPO_STRUCTURE.md", name: "Repo Structure", desc: "Standard folders and baseline tooling." },
  { file: "DATASET_CARD.md", name: "Dataset Card", desc: "For projects that release a dataset or benchmark." },
  { file: "OPEN_SOURCE_PLAYBOOK.md", name: "Open-Source Playbook", desc: "Licensing, releasing and contributing upstream." },
  { file: "CV_BULLETS.md", name: "CV Bullets", desc: "Quantified CV bullets and interview questions." },
];

/** "3–4" -> [3, 4]; "4" -> [4, 4] */
export function weeksRange(weeks: string): [number, number] {
  const nums = weeks.split(/[–-]/).map((n) => Number(n.trim()));
  return [nums[0], nums[nums.length - 1]];
}

/** Compact project data the client scripts need (plan tray, search). */
export const clientTopics = topics.map((t) => ({
  slug: t.slug,
  cat: t.cat,
  title: t.title,
  what: t.what,
  level: t.level,
  roles: t.roles,
  weeks: weeksRange(t.weeks),
  core: !!t.core,
  tags: t.tags,
  href: projectHref(t),
}));
export type ClientTopic = (typeof clientTopics)[number];
