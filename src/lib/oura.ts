// Oura API v2 integration
// Token is read from import.meta.env.VITE_OURA_TOKEN

const BASE_URL = "/oura-api";

export interface OuraReadiness {
  day: string;
  score: number | null;
  temperature_deviation: number | null;
  hrv_balance_score: number | null;
  recovery_index_score: number | null;
}

export interface OuraSleep {
  day: string;
  score: number | null;
  total_sleep_duration: number | null; // seconds
  efficiency: number | null;
  deep_sleep_duration: number | null;
  rem_sleep_duration: number | null;
}

export interface OuraActivity {
  day: string;
  score: number | null;
  active_calories: number | null;
  steps: number | null;
}

export interface OuraDayData {
  readiness: OuraReadiness | null;
  sleep: OuraSleep | null;
  activity: OuraActivity | null;
}

function getToken(): string | null {
  return import.meta.env.VITE_OURA_TOKEN ?? null;
}

async function ouraGet<T>(
  endpoint: string,
  params: Record<string, string>
): Promise<T[]> {
  const token = getToken();
  if (!token) throw new Error("VITE_OURA_TOKEN not set");

  const url = new URL(`${BASE_URL}/${endpoint}`);
  Object.entries(params).forEach(([k, v]) => url.searchParams.set(k, v));

  const res = await fetch(url.toString(), {
    headers: { Authorization: `Bearer ${token}` },
  });

  if (!res.ok) {
    throw new Error(`Oura API error: ${res.status} ${res.statusText}`);
  }

  const json = await res.json();
  return json.data as T[];
}

/**
 * Fetch a day's readiness, sleep, and activity data from Oura.
 * date: "YYYY-MM-DD"
 */
export async function fetchOuraDayData(date: string): Promise<OuraDayData> {
  const params = { start_date: date, end_date: date };

  const [readinessArr, sleepArr, activityArr] = await Promise.all([
    ouraGet<OuraReadiness>("daily_readiness", params).catch(() => [] as OuraReadiness[]),
    ouraGet<OuraSleep>("daily_sleep", params).catch(() => [] as OuraSleep[]),
    ouraGet<OuraActivity>("daily_activity", params).catch(() => [] as OuraActivity[]),
  ]);

  return {
    readiness: readinessArr[0] ?? null,
    sleep: sleepArr[0] ?? null,
    activity: activityArr[0] ?? null,
  };
}

/** Convert seconds to "Xh Ym" */
export function formatDuration(seconds: number | null): string {
  if (seconds == null) return "-";
  const h = Math.floor(seconds / 3600);
  const m = Math.floor((seconds % 3600) / 60);
  return m > 0 ? `${h}h ${m}m` : `${h}h`;
}

/** Return a color class based on a 0–100 score */
export function scoreColor(score: number | null): string {
  if (score == null) return "text-slate-400";
  if (score >= 85) return "text-emerald-600";
  if (score >= 70) return "text-amber-600";
  return "text-rose-600";
}

/** Return a label based on score */
export function scoreLabel(score: number | null): string {
  if (score == null) return "-";
  if (score >= 85) return "Optimal";
  if (score >= 70) return "Good";
  if (score >= 60) return "Fair";
  return "Low";
}

export function hasToken(): boolean {
  return Boolean(import.meta.env.VITE_OURA_TOKEN);
}
