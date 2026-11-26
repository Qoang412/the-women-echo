export const CATEGORIES = [
  "Domestic violence",
  "Sexual / gender-based violence",
  "Early / forced marriage",
  "Denial of education",
  "Economic exclusion",
  "Discrimination in aid distribution",
  "Harassment in the community",
  "Health access",
  "Safety / shelter",
  "Other",
];
export const CAMPS = ["Kakuma", "Kalobeyei", "Dadaab", "Nyarugusu", "Bidibidi", "Gambella"];
export const ORGS = ["UNHCR", "NRC", "IRC", "UNFPA", "UNICEF", "Camp management", "Let The Women Echo decide"];
export const LANGUAGES = ["English", "Arabic", "French", "Swahili", "Somali", "Kinyarwanda", "Nuer", "Dinka"];
export const STATUSES = ["Received", "Under review", "Referred", "In progress", "Resolved", "Closed"] as const;

export type StoredReport = {
  code: string;
  category: string;
  camp: string;
  urgency: string;
  organization: string;
  createdAt: string;
  statusIndex: number;
};

const KEY = "twe-reports";

export function makeTrackingCode(year = new Date().getFullYear()) {
  const chars = "ABCDEFGHJKLMNPQRSTUVWXYZ23456789";
  let s = "";
  for (let i = 0; i < 5; i++) s += chars[Math.floor(Math.random() * chars.length)];
  return `TWE-${year}-${s}`;
}

/** Child-protection rule: reports from under-18s go to UNICEF. */
export function routeOrganization(category: string, preferred: string, ageGroup?: string) {
  if (ageGroup === "Under 18") return "UNICEF";
  if (preferred && preferred !== "Let The Women Echo decide") return preferred;
  if (category.includes("violence") || category.includes("marriage")) return "UNFPA";
  if (category.includes("aid") || category.includes("Safety")) return "NRC";
  if (category.includes("education")) return "UNICEF";
  return "UNHCR";
}

export function saveReport(r: StoredReport) {
  const all = loadReports();
  all.push(r);
  localStorage.setItem(KEY, JSON.stringify(all));
}
export function loadReports(): StoredReport[] {
  try { return JSON.parse(localStorage.getItem(KEY) || "[]"); } catch { return []; }
}
export function findReport(code: string) {
  return loadReports().find((r) => r.code === code.trim().toUpperCase());
}
