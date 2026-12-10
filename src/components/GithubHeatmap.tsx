import React, { useState, useEffect, useMemo, useCallback } from 'react';
import { createPortal } from 'react-dom';
import './styles/GithubHeatmap.css';

interface ContributionDay {
  date: string;
  count: number;
  level: number;
}

interface HoverState {
  contribution: ContributionDay;
  left: number;
  top: number;
  placement: 'above' | 'below';
  weekIndex: number;
  dayIndex: number;
}

interface FloatingTooltip {
  text: string;
  left: number;
  top: number;
  placement: 'above' | 'below';
}

interface LanguageStat {
  name: string;
  percentage: number;
  color: string;
}

interface AchievementItem {
  id: 'pull-shark' | 'pair-extraordinaire' | 'quickdraw' | 'yolo';
  name: string;
  tier?: string;
  description: string;
  accent: string;
}

const GITHUB_USERNAME = 'yashrajsharan18';
const TOTAL_REPOS = 38;
const MONTHS_COUNT = 9;
const CELL_SIZE = 21;
const CELL_GAP = 4;
const CELL_RADIUS = 5;

const GITHUB_COLORS = ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'];

const MOST_USED_LANGUAGES: LanguageStat[] = [
  { name: 'Go', percentage: 56.71, color: '#00ADD8' },
  { name: 'TypeScript', percentage: 18.95, color: '#3178C6' },
  { name: 'Python', percentage: 10.01, color: '#3572A5' },
  { name: 'Jupyter Notebook', percentage: 5.05, color: '#DA5B0B' },
  { name: 'Swift', percentage: 4.82, color: '#F05138' },
  { name: 'Dart', percentage: 4.46, color: '#00B4AB' },
];

const GITHUB_ACHIEVEMENTS: AchievementItem[] = [
  {
    id: 'pull-shark',
    name: 'Pull Shark',
    tier: 'x3',
    description: 'Pull Shark (x3 · Silver) · Merged pull requests',
    accent: '#cbd5e1',
  },
  {
    id: 'pair-extraordinaire',
    name: 'Pair Extraordinaire',
    description: 'Pair Extraordinaire · Coauthored merged PR commits',
    accent: '#39d353',
  },
  {
    id: 'quickdraw',
    name: 'Quickdraw',
    description: 'Quickdraw · Closed an issue or PR within 5 minutes',
    accent: '#fbbf24',
  },
  {
    id: 'yolo',
    name: 'YOLO',
    description: 'YOLO · Merged a PR without code review',
    accent: '#c2a4ff',
  },
];

function AchievementBadgeSvg({ id }: { id: AchievementItem['id'] }) {
  switch (id) {
    case 'pull-shark':
      return (
        <svg viewBox="0 0 64 64" className="github-achievement-svg" aria-hidden="true">
          <defs>
            <linearGradient id="gh-ach-shark-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f1f5f9" />
              <stop offset="50%" stopColor="#94a3b8" />
              <stop offset="100%" stopColor="#e2e8f0" />
            </linearGradient>
            <radialGradient id="gh-ach-shark-bg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#2c353d" />
              <stop offset="100%" stopColor="#121619" />
            </radialGradient>
            <linearGradient id="gh-ach-shark-body" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#e2e8f0" />
              <stop offset="100%" stopColor="#94a3b8" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill="url(#gh-ach-shark-bg)" stroke="url(#gh-ach-shark-ring)" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="25.5" fill="none" stroke="rgba(226,232,240,0.16)" strokeWidth="0.9" />
          {/* Dorsal fin & shark silhouette */}
          <path
            d="M32 11 C34.5 17 37 21 39 24 C45 26 49 32 48.5 40 C48 45.5 43 49 32 49 C21 49 16 45.5 15.5 40 C15 32 19 26 25 24 C27 21 29.5 17 32 11 Z"
            fill="url(#gh-ach-shark-body)"
          />
          {/* Shark eyes */}
          <circle cx="24.5" cy="30.5" r="2" fill="#0d1117" />
          <circle cx="39.5" cy="30.5" r="2" fill="#0d1117" />
          <circle cx="25.1" cy="29.9" r="0.65" fill="#ffffff" />
          <circle cx="40.1" cy="29.9" r="0.65" fill="#ffffff" />
          {/* Smile / PR card held in mouth */}
          <path d="M22.5 36 Q32 41.5 41.5 36" fill="none" stroke="#0d1117" strokeWidth="1.8" strokeLinecap="round" />
          <rect x="25.5" y="37.5" width="13" height="12.5" rx="2.5" fill="#121616" stroke="#cbd5e1" strokeWidth="1.2" />
          {/* Pull Request icon inside card */}
          <circle cx="29.5" cy="41.5" r="1.4" fill="none" stroke="#e2e8f0" strokeWidth="1.1" />
          <circle cx="29.5" cy="46.5" r="1.4" fill="none" stroke="#e2e8f0" strokeWidth="1.1" />
          <line x1="29.5" y1="42.9" x2="29.5" y2="45.1" stroke="#e2e8f0" strokeWidth="1.1" />
          <circle cx="34.5" cy="46.5" r="1.4" fill="none" stroke="#39d353" strokeWidth="1.1" />
          <path d="M34.5 45.1 V43 C34.5 41.8 33.7 41.5 32.5 41.5" fill="none" stroke="#39d353" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'pair-extraordinaire':
      return (
        <svg viewBox="0 0 64 64" className="github-achievement-svg" aria-hidden="true">
          <defs>
            <linearGradient id="gh-ach-pair-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#6ee7b7" />
              <stop offset="50%" stopColor="#39d353" />
              <stop offset="100%" stopColor="#166534" />
            </linearGradient>
            <radialGradient id="gh-ach-pair-bg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#133320" />
              <stop offset="100%" stopColor="#0c1510" />
            </radialGradient>
            <linearGradient id="gh-ach-pod" x1="0%" y1="100%" x2="100%" y2="0%">
              <stop offset="0%" stopColor="#15803d" />
              <stop offset="100%" stopColor="#39d353" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill="url(#gh-ach-pair-bg)" stroke="url(#gh-ach-pair-ring)" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="25.5" fill="none" stroke="rgba(57,211,83,0.2)" strokeWidth="0.9" />
          {/* Curved pea pod */}
          <path
            d="M15 41 C16 27 29 16 46 17 C49 28 38 47 19 46 C16.5 45.8 14.8 43.5 15 41 Z"
            fill="url(#gh-ach-pod)"
            stroke="#86efac"
            strokeWidth="1.2"
          />
          <path
            d="M19 41 C22 30 32 22 44 21 C44 31 34 43 21 43 Z"
            fill="#0d2616"
          />
          {/* Two glowing peas */}
          <circle cx="26.5" cy="36" r="6.2" fill="#4ade80" stroke="#bbf7d0" strokeWidth="1" />
          <circle cx="37.5" cy="27.5" r="6.2" fill="#39d353" stroke="#bbf7d0" strokeWidth="1" />
          {/* Pea faces */}
          <circle cx="24.8" cy="35.1" r="1.1" fill="#071a0e" />
          <circle cx="28.3" cy="35.1" r="1.1" fill="#071a0e" />
          <path d="M25.1 37.8 Q26.6 39.2 28 37.8" fill="none" stroke="#071a0e" strokeWidth="1.1" strokeLinecap="round" />
          <circle cx="35.8" cy="26.6" r="1.1" fill="#071a0e" />
          <circle cx="39.3" cy="26.6" r="1.1" fill="#071a0e" />
          <path d="M36.1 29.3 Q37.6 30.7 39 29.3" fill="none" stroke="#071a0e" strokeWidth="1.1" strokeLinecap="round" />
        </svg>
      );

    case 'quickdraw':
      return (
        <svg viewBox="0 0 64 64" className="github-achievement-svg" aria-hidden="true">
          <defs>
            <linearGradient id="gh-ach-quick-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#fde68a" />
              <stop offset="50%" stopColor="#f59e0b" />
              <stop offset="100%" stopColor="#b45309" />
            </linearGradient>
            <radialGradient id="gh-ach-quick-bg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#32230f" />
              <stop offset="100%" stopColor="#14110c" />
            </radialGradient>
            <linearGradient id="gh-ach-hat" x1="0%" y1="0%" x2="0%" y2="100%">
              <stop offset="0%" stopColor="#fbbf24" />
              <stop offset="100%" stopColor="#d97706" />
            </linearGradient>
          </defs>
          <circle cx="32" cy="32" r="29" fill="url(#gh-ach-quick-bg)" stroke="url(#gh-ach-quick-ring)" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="25.5" fill="none" stroke="rgba(251,191,36,0.2)" strokeWidth="0.9" />
          {/* Cowboy hat */}
          <path
            d="M21 25 C22.5 16.5 26 14 29 17.5 C31 19.5 33 19.5 35 17.5 C38 14 41.5 16.5 43 25 Z"
            fill="url(#gh-ach-hat)"
          />
          <path
            d="M14.5 25.5 C21 28.5 43 28.5 49.5 25.5 C46.5 29.8 39.5 31 32 31 C24.5 31 17.5 29.8 14.5 25.5 Z"
            fill="#f59e0b"
          />
          {/* Octocat face under hat */}
          <circle cx="32" cy="38.5" r="9.5" fill="#fde68a" stroke="#f59e0b" strokeWidth="1.2" />
          <path d="M27.2 37.2 Q28.8 35.4 30.4 37.2" fill="none" stroke="#1c140a" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M33.6 37.2 Q35.2 35.4 36.8 37.2" fill="none" stroke="#1c140a" strokeWidth="1.6" strokeLinecap="round" />
          <path d="M28.5 41.2 Q32 44.8 35.5 41.2 Z" fill="#b45309" />
          {/* Twin quickdraw sparks */}
          <path d="M13 38 L18.5 35.5 L16.5 40.5 L20.5 42" fill="none" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <path d="M51 38 L45.5 35.5 L47.5 40.5 L43.5 42" fill="none" stroke="#fb923c" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
        </svg>
      );

    case 'yolo':
      return (
        <svg viewBox="0 0 64 64" className="github-achievement-svg" aria-hidden="true">
          <defs>
            <linearGradient id="gh-ach-yolo-ring" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f472b6" />
              <stop offset="35%" stopColor="#c2a4ff" />
              <stop offset="70%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#34d399" />
            </linearGradient>
            <radialGradient id="gh-ach-yolo-bg" cx="50%" cy="35%" r="65%">
              <stop offset="0%" stopColor="#231c35" />
              <stop offset="100%" stopColor="#12111a" />
            </radialGradient>
            <linearGradient id="gh-ach-yolo-text" x1="0%" y1="0%" x2="100%" y2="100%">
              <stop offset="0%" stopColor="#f5f3ff" />
              <stop offset="100%" stopColor="#d8b4fe" />
            </linearGradient>
            <clipPath id="gh-ach-yolo-clip">
              <circle cx="32" cy="32" r="25" />
            </clipPath>
          </defs>
          <circle cx="32" cy="32" r="29" fill="url(#gh-ach-yolo-bg)" stroke="url(#gh-ach-yolo-ring)" strokeWidth="2.2" />
          <circle cx="32" cy="32" r="25.5" fill="none" stroke="rgba(194,164,255,0.22)" strokeWidth="0.9" />
          {/* Subtle diagonal prism ribbons */}
          <g clipPath="url(#gh-ach-yolo-clip)">
            <path d="M8 25 L56 17" stroke="rgba(244,114,182,0.22)" strokeWidth="5" strokeLinecap="round" />
            <path d="M8 34 L56 26" stroke="rgba(194,164,255,0.2)" strokeWidth="5" strokeLinecap="round" />
            <path d="M8 43 L56 35" stroke="rgba(56,189,248,0.2)" strokeWidth="5" strokeLinecap="round" />
          </g>
          {/* Tilted YO / LO + code chevrons */}
          <g transform="rotate(-11 32 32)">
            <text
              x="32"
              y="30"
              textAnchor="middle"
              fill="url(#gh-ach-yolo-text)"
              fontSize="14.5"
              fontWeight="800"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
              letterSpacing="0.8"
            >
              YO
            </text>
            <text
              x="32"
              y="44.5"
              textAnchor="middle"
              fill="url(#gh-ach-yolo-text)"
              fontSize="14.5"
              fontWeight="800"
              fontFamily="'JetBrains Mono', ui-monospace, monospace"
              letterSpacing="0.8"
            >
              LO
            </text>
            <path d="M16.5 34.5 L12.5 37.5 L16.5 40.5" fill="none" stroke="#38bdf8" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M47.5 23.5 L51.5 26.5 L47.5 29.5" fill="none" stroke="#f472b6" strokeWidth="1.9" strokeLinecap="round" strokeLinejoin="round" />
          </g>
        </svg>
      );
  }
}

const CONTRIBUTION_ENDPOINTS = [
  (username: string) => `https://github-contributions-api.jogruber.de/v4/${username}?y=last`,
  (username: string) => `https://github-contributions-api.kawarimidoll.deno.net/${username}.json?flat=true`,
  (username: string) => `https://github-contributions-api.deno.dev/${username}.json?flat=true`,
];

const LEVEL_NAME_MAP: Record<string, number> = {
  NONE: 0,
  FIRST_QUARTILE: 1,
  SECOND_QUARTILE: 2,
  THIRD_QUARTILE: 3,
  FOURTH_QUARTILE: 4,
};

interface RawContributionItem {
  date?: unknown;
  count?: unknown;
  contributionCount?: unknown;
  level?: unknown;
  contributionLevel?: unknown;
}

function normalizeContributions(
  rawData: unknown
): { contributions: ContributionDay[]; total: number } | null {
  if (!rawData || typeof rawData !== 'object') return null;
  const record = rawData as {
    contributions?: unknown;
    total?: { lastYear?: unknown };
    totalContributions?: unknown;
  };
  if (!Array.isArray(record.contributions)) return null;

  const flatItems = record.contributions.flat(2) as RawContributionItem[];
  const normalized: ContributionDay[] = [];

  for (const item of flatItems) {
    if (!item || typeof item !== 'object') continue;
    const date = typeof item.date === 'string' ? item.date : '';
    if (!parseISODate(date)) continue;

    const rawCount =
      typeof item.count === 'number'
        ? item.count
        : typeof item.contributionCount === 'number'
          ? item.contributionCount
          : 0;
    const count = Math.max(0, rawCount);

    let level = -1;
    if (
      typeof item.level === 'number' &&
      Number.isInteger(item.level) &&
      item.level >= 0 &&
      item.level <= 4
    ) {
      level = count === 0 ? 0 : item.level;
    } else if (
      typeof item.contributionLevel === 'string' &&
      item.contributionLevel in LEVEL_NAME_MAP
    ) {
      level = count === 0 ? 0 : LEVEL_NAME_MAP[item.contributionLevel];
    }

    normalized.push({ date, count, level });
  }

  if (normalized.length === 0) return null;

  const computedSum = normalized.reduce((acc, c) => acc + c.count, 0);
  const apiTotal =
    typeof record.total?.lastYear === 'number'
      ? record.total.lastYear
      : typeof record.totalContributions === 'number'
        ? record.totalContributions
        : 0;

  return {
    contributions: normalized,
    total: Math.max(computedSum, apiTotal),
  };
}

async function fetchGithubContributions(
  username: string,
  signal: AbortSignal
): Promise<{ contributions: ContributionDay[]; total: number }> {
  let lastError = 'Could not load GitHub contributions.';

  for (const buildUrl of CONTRIBUTION_ENDPOINTS) {
    try {
      const res = await fetch(buildUrl(username), { signal });
      if (!res.ok) {
        lastError =
          res.status === 404
            ? `GitHub account "${username}" not found.`
            : `GitHub contributions service returned ${res.status}.`;
        continue;
      }
      const json: unknown = await res.json();
      const parsed = normalizeContributions(json);
      if (parsed) return parsed;
      lastError = 'No public contributions found.';
    } catch (err) {
      if (signal.aborted) throw err;
      lastError =
        err instanceof Error ? err.message : 'Network error while loading contributions.';
    }
  }

  throw new Error(lastError);
}

function parseISODate(dateStr: string): Date | null {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(dateStr)) return null;
  const d = new Date(`${dateStr}T00:00:00.000Z`);
  return Number.isNaN(d.getTime()) ? null : d;
}

function formatDateISO(d: Date): string {
  return d.toISOString().slice(0, 10);
}

function addDays(d: Date, days: number): Date {
  const next = new Date(d);
  next.setUTCDate(next.getUTCDate() + days);
  return next;
}

function filterLastMonths(items: ContributionDay[], monthsCount: number): ContributionDay[] {
  const valid = items
    .map(c => ({ item: c, date: parseISODate(c.date) }))
    .filter((c): c is { item: ContributionDay; date: Date } => c.date !== null);

  const maxDate = valid.reduce<Date | null>((max, c) => (!max || c.date > max ? c.date : max), null);
  if (!maxDate) return [];

  const cutoff = new Date(maxDate);
  cutoff.setUTCMonth(cutoff.getUTCMonth() - Math.max(1, Math.min(12, Math.round(monthsCount))));
  return valid.filter(c => c.date >= cutoff).map(c => c.item);
}

function packIntoWeeks(items: ContributionDay[]): ContributionDay[][] {
  const valid = items
    .map(c => ({ ...c, parsedDate: parseISODate(c.date) }))
    .filter((c): c is ContributionDay & { parsedDate: Date } => c.parsedDate !== null && Number.isFinite(c.count))
    .sort((a, b) => a.date.localeCompare(b.date));

  if (valid.length === 0) return [];

  const maxCount = Math.max(0, ...valid.map(c => c.count));
  const map = new Map<string, ContributionDay>(valid.map(c => [c.date, c]));
  const first = valid[0].parsedDate;
  const last = valid[valid.length - 1].parsedDate;

  const start = addDays(first, -first.getUTCDay());
  const end = addDays(last, 6 - last.getUTCDay());
  const result: ContributionDay[] = [];

  for (let d = start; d <= end; d = addDays(d, 1)) {
    const dateStr = formatDateISO(d);
    const existing = map.get(dateStr);
    const count = Math.max(0, existing?.count ?? 0);
    const lvl =
      Number.isInteger(existing?.level) && existing!.level >= 0 && existing!.level <= 4
        ? (count === 0 ? 0 : existing!.level)
        : (count === 0 ? 0 : Math.min(4, Math.max(1, Math.ceil((count / maxCount) * 4))));
    result.push({ date: dateStr, count, level: lvl });
  }

  const weeks: ContributionDay[][] = [];
  for (let i = 0; i < result.length; i += 7) {
    weeks.push(result.slice(i, i + 7));
  }
  return weeks;
}

function formatTooltipText(item: ContributionDay): string {
  const dateObj = parseISODate(item.date) ?? new Date();
  const dateStr = new Intl.DateTimeFormat('en-US', { month: 'short', day: 'numeric', timeZone: 'UTC' }).format(dateObj);
  const word = item.count === 1 ? 'contribution' : 'contributions';
  return `${item.count} ${word} · ${dateStr}`;
}

function getMonthLabel(week: ContributionDay[]): string | null {
  const firstOfMonth = week.find(r => parseISODate(r.date)?.getUTCDate() === 1);
  const firstDay = week[0];
  const dateObj = parseISODate(firstOfMonth?.date ?? firstDay?.date ?? '');
  return dateObj ? new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' }).format(dateObj) : null;
}

const GithubHeatmap: React.FC = () => {
  const [dataState, setDataState] = useState<{
    status: 'loading' | 'ready' | 'error';
    contributions?: ContributionDay[];
    total?: number;
    message?: string;
  }>({ status: 'loading' });

  const [hovered, setHovered] = useState<HoverState | null>(null);
  const [hoveredLang, setHoveredLang] = useState<string | null>(null);
  const [achievementTooltip, setAchievementTooltip] = useState<FloatingTooltip | null>(null);

  const activeLanguage = useMemo(() => {
    if (!hoveredLang) return MOST_USED_LANGUAGES[0];
    return MOST_USED_LANGUAGES.find(lang => lang.name === hoveredLang) ?? MOST_USED_LANGUAGES[0];
  }, [hoveredLang]);

  useEffect(() => {
    let isMounted = true;
    const controller = new AbortController();

    fetchGithubContributions(GITHUB_USERNAME, controller.signal)
      .then(({ contributions, total }) => {
        if (isMounted) {
          setDataState({ status: 'ready', contributions, total });
        }
      })
      .catch(err => {
        if (!controller.signal.aborted && isMounted) {
          setDataState({
            status: 'error',
            message: err instanceof Error ? err.message : 'Could not load contributions.'
          });
        }
      });

    return () => {
      isMounted = false;
      controller.abort();
    };
  }, []);

  const totalContributions = useMemo(() => {
    if (typeof dataState.total === 'number') return dataState.total;
    if (dataState.contributions && dataState.contributions.length > 0) {
      return dataState.contributions.reduce((acc, c) => acc + (c.count || 0), 0);
    }
    return null;
  }, [dataState]);

  const weeks = useMemo(() => {
    if (dataState.status !== 'ready' || !dataState.contributions) return [];
    const filtered = filterLastMonths(dataState.contributions, MONTHS_COUNT);
    return packIntoWeeks(filtered);
  }, [dataState]);

  useEffect(() => {
    const handleScroll = () => {
      setHovered(null);
      setAchievementTooltip(null);
    };
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => {
      window.removeEventListener('scroll', handleScroll);
    };
  }, []);

  const handleCellHover = useCallback(
    (el: HTMLElement, item: ContributionDay, weekIndex: number, dayIndex: number) => {
      const rect = el.getBoundingClientRect();
      const placement = rect.top > 56 ? 'above' : 'below';
      const left = Math.min(Math.max(rect.left + rect.width / 2, 96), window.innerWidth - 96);
      const top = placement === 'above' ? rect.top - 8 : rect.bottom + 8;

      setAchievementTooltip(null);
      setHovered({
        contribution: item,
        left,
        top,
        placement,
        weekIndex,
        dayIndex
      });
    },
    []
  );

  const handleAchievementHover = useCallback(
    (el: HTMLElement, description: string) => {
      const rect = el.getBoundingClientRect();
      const placement = rect.top > 56 ? 'above' : 'below';
      const margin = Math.min(180, window.innerWidth / 2);
      const left = Math.min(Math.max(rect.left + rect.width / 2, margin), window.innerWidth - margin);
      const top = placement === 'above' ? rect.top - 10 : rect.bottom + 10;

      setHovered(null);
      setAchievementTooltip({
        text: description,
        left,
        top,
        placement,
      });
    },
    []
  );

  return (
    <section className="github-activity-wrapper" id="github-heatmap" data-cursor="disable">
      <div className="github-activity-section" data-cursor="disable">
        <div className="section-heading">
          <div className="section-title-wrapper">
            <h2>GitHub activity</h2>
            <div className="github-header-badges">
              <div className="github-total-badge">
                <span className="github-badge-dot" />
                <span>
                  {totalContributions !== null ? (
                    <>
                      <strong>{totalContributions}</strong> contributions in the last year
                    </>
                  ) : dataState.status === 'error' ? (
                    'Live activity temporarily unavailable'
                  ) : (
                    'Loading contributions...'
                  )}
                </span>
              </div>
              <a
                href={`https://github.com/${GITHUB_USERNAME}?tab=repositories`}
                target="_blank"
                rel="noreferrer"
                className="github-total-badge github-repos-badge"
                data-cursor="disable"
              >
                <svg
                  className="github-repo-icon"
                  width="14"
                  height="14"
                  viewBox="0 0 16 16"
                  fill="currentColor"
                  aria-hidden="true"
                >
                  <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
                </svg>
                <span>
                  <strong>{TOTAL_REPOS}</strong> total repos
                </span>
              </a>
            </div>
          </div>
          <a
            href={`https://github.com/${GITHUB_USERNAME}`}
            target="_blank"
            rel="noreferrer"
            className="view-profile-link"
            data-cursor="disable"
          >
            View profile
            <svg
              width="14"
              height="14"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <line x1="7" y1="17" x2="17" y2="7" />
              <polyline points="7 7 17 7 17 17" />
            </svg>
          </a>
        </div>

        <div className="github-activity-card" data-cursor="disable">
          {dataState.status === 'loading' && (
            <div className="github-activity-loading">
              <div className="github-activity-grid" style={{ gap: CELL_GAP }} data-cursor="disable">
                {Array.from({ length: 40 }).map((_, w) => (
                  <div key={w} className="github-activity-column" style={{ gap: CELL_GAP }}>
                    {Array.from({ length: 7 }).map((_, d) => (
                      <span
                        key={d}
                        className="github-activity-cell-skeleton"
                        style={{
                          width: CELL_SIZE,
                          height: CELL_SIZE,
                          borderRadius: CELL_RADIUS,
                          animationDelay: `${(w + d) * 12}ms`
                        }}
                      />
                    ))}
                  </div>
                ))}
              </div>
            </div>
          )}

          {dataState.status === 'error' && (
            <p className="github-activity-error">{dataState.message}</p>
          )}

          {dataState.status === 'ready' && weeks.length > 0 && (
            <div className="github-activity-inner" data-cursor="disable">
              {/* Month Labels */}
              <div
                className="github-activity-months"
                style={{ width: weeks.length * CELL_SIZE + (weeks.length - 1) * CELL_GAP }}
                aria-hidden="true"
              >
                {weeks.map((week, weekIdx) => {
                  const month = getMonthLabel(week);
                  const isFirstWeek = weekIdx === 0;
                  const hasFirstOfMonth = week.some(d => parseISODate(d.date)?.getUTCDate() === 1);
                  if (!month || (!isFirstWeek && !hasFirstOfMonth)) return null;
                  return (
                    <span
                      key={`month-${weekIdx}`}
                      className="github-activity-month-label"
                      style={{ left: weekIdx * (CELL_SIZE + CELL_GAP) }}
                    >
                      {month}
                    </span>
                  );
                })}
              </div>

              {/* Grid */}
              <div
                className="github-activity-grid"
                style={{ gap: CELL_GAP }}
                role="img"
                aria-label={`GitHub contribution calendar for ${GITHUB_USERNAME}`}
                data-cursor="disable"
                onMouseLeave={() => setHovered(null)}
              >
                {weeks.map((week, weekIndex) => (
                  <div key={`week-${weekIndex}`} className="github-activity-column" style={{ gap: CELL_GAP }}>
                    {week.map((item, dayIndex) => {
                      const dist = hovered
                        ? Math.hypot(weekIndex - hovered.weekIndex, dayIndex - hovered.dayIndex)
                        : Infinity;
                      const proximity = Math.max(0, 1 - dist / 3);
                      const filter =
                        proximity > 0
                          ? `brightness(${1 + proximity * 0.45}) saturate(${1 + proximity * 0.2})`
                          : undefined;

                      const m = ((weekIndex * 17 + dayIndex * 31) % 11) / 10;
                      const twinkleDuration = `${(2.2 + m * 1.4).toFixed(2)}s`;
                      const twinkleDelay = `${((weekIndex + dayIndex * 2) * 0.018 + m * 0.85).toFixed(2)}s`;
                      const entranceDelay = `${((weekIndex + dayIndex * 2) * 0.012).toFixed(3)}s`;

                      const color = GITHUB_COLORS[item.level] ?? GITHUB_COLORS[0];

                      return (
                        <div
                          key={item.date}
                          className="github-activity-cell-wrapper"
                          data-cursor="disable"
                          style={{
                            width: CELL_SIZE,
                            height: CELL_SIZE,
                            borderRadius: CELL_RADIUS,
                            filter
                          }}
                          onMouseEnter={e => handleCellHover(e.currentTarget, item, weekIndex, dayIndex)}
                        >
                          <span
                            className="github-activity-cell"
                            style={{
                              backgroundColor: color,
                              borderRadius: CELL_RADIUS,
                              animationDuration: `${twinkleDuration}, 0.35s`,
                              animationDelay: `${twinkleDelay}, ${entranceDelay}`
                            }}
                          />
                        </div>
                      );
                    })}
                  </div>
                ))}
              </div>

              {/* Floating Pill Tooltip rendered into document.body to break out of transformed ScrollSmoother parent */}
              {hovered && typeof document !== 'undefined' && createPortal(
                <div
                  role="tooltip"
                  className="github-activity-tooltip"
                  data-cursor="disable"
                  style={{
                    left: `${hovered.left}px`,
                    top: `${hovered.top}px`,
                    transform: `translate(-50%, ${hovered.placement === 'above' ? '-100%' : '0%'})`
                  }}
                >
                  {formatTooltipText(hovered.contribution)}
                </div>,
                document.body
              )}

              {/* Footer with Legend & Total Contributions */}
              <div
                className="github-activity-footer"
                style={{ width: weeks.length * CELL_SIZE + (weeks.length - 1) * CELL_GAP }}
              >
                <div className="github-activity-legend" aria-label="Contribution activity legend">
                  <span className="github-legend-label">Less</span>
                  <div className="github-legend-cells">
                    {GITHUB_COLORS.map((color, idx) => (
                      <span
                        key={color}
                        style={{
                          width: CELL_SIZE,
                          height: CELL_SIZE,
                          backgroundColor: color,
                          borderRadius: CELL_RADIUS
                        }}
                        aria-label={`Level ${idx}`}
                      />
                    ))}
                  </div>
                  <span className="github-legend-label">More</span>
                </div>

                <div className="github-activity-total">
                  <span className="github-total-count">{totalContributions}</span>
                  <span className="github-total-label">contributions in the last year</span>
                </div>
              </div>
            </div>
          )}
        </div>

        {/* Bento Insights Row: Most Used Languages + Achievements & Highlights */}
        <div className="github-insights-grid" data-cursor="disable">
          {/* Card 1: Most Used Languages */}
          <div className="github-subcard github-languages-card" data-cursor="disable">
            <div className="github-subcard-body">
              <div className="github-subcard-header">
                <h3 className="github-subcard-title">Most used languages</h3>
                <span className="github-subcard-meta">
                  <svg
                    width="12"
                    height="12"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M2 2.5A2.5 2.5 0 0 1 4.5 0h8.75a.75.75 0 0 1 .75.75v12.5a.75.75 0 0 1-.75.75h-2.5a.75.75 0 0 1 0-1.5h1.75v-2h-8a1 1 0 0 0-.714 1.7.75.75 0 1 1-1.072 1.05A2.495 2.495 0 0 1 2 11.5Zm10.5-1h-8a1 1 0 0 0-1 1v6.708A2.486 2.486 0 0 1 4.5 9h8ZM5 12.25a.25.25 0 0 1 .25-.25h3.5a.25.25 0 0 1 .25.25v3.25a.25.25 0 0 1-.4.2l-1.45-1.087a.249.249 0 0 0-.3 0L5.4 15.7a.25.25 0 0 1-.4-.2Z" />
                  </svg>
                  <strong>{TOTAL_REPOS}</strong> repos
                </span>
              </div>

              {/* Segmented Language Distribution Bar */}
              <div
                className="github-lang-bar"
                role="img"
                aria-label={`Most used languages across ${TOTAL_REPOS} repositories: ${MOST_USED_LANGUAGES.map(l => `${l.name} ${l.percentage}%`).join(', ')}`}
                onMouseLeave={() => setHoveredLang(null)}
              >
                {MOST_USED_LANGUAGES.map(lang => {
                  const isActive = hoveredLang === lang.name;
                  const isDimmed = hoveredLang !== null && !isActive;
                  return (
                    <span
                      key={lang.name}
                      className={`github-lang-segment ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                      style={{
                        flexGrow: lang.percentage,
                        backgroundColor: lang.color,
                        boxShadow: isActive ? `0 0 12px ${lang.color}88` : undefined,
                      }}
                      onMouseEnter={() => setHoveredLang(lang.name)}
                    />
                  );
                })}
              </div>

              {/* 2-Column Language Breakdown */}
              <div className="github-lang-list" onMouseLeave={() => setHoveredLang(null)}>
                {MOST_USED_LANGUAGES.map(lang => {
                  const isActive = hoveredLang === lang.name;
                  const isDimmed = hoveredLang !== null && !isActive;
                  return (
                    <button
                      type="button"
                      key={lang.name}
                      className={`github-lang-item ${isActive ? 'is-active' : ''} ${isDimmed ? 'is-dimmed' : ''}`}
                      onMouseEnter={() => setHoveredLang(lang.name)}
                      onFocus={() => setHoveredLang(lang.name)}
                      onBlur={() => setHoveredLang(null)}
                      onClick={() => setHoveredLang(prev => (prev === lang.name ? null : lang.name))}
                      data-cursor="disable"
                    >
                      <span className="github-lang-left">
                        <span
                          className="github-lang-dot"
                          style={{
                            backgroundColor: lang.color,
                            boxShadow: isActive ? `0 0 10px ${lang.color}` : undefined,
                          }}
                        />
                        <span className="github-lang-name">{lang.name}</span>
                      </span>
                      <span className="github-lang-pct">{lang.percentage.toFixed(2)}%</span>
                    </button>
                  );
                })}
              </div>
            </div>

            <div className="github-subcard-divider" aria-hidden="true" />

            <div className="github-lang-footer">
              <span className="github-lang-footer-label">
                {hoveredLang ? 'Selected' : 'Top language'}
              </span>
              <span className="github-lang-footer-value">
                <span
                  className="github-lang-dot"
                  style={{ backgroundColor: activeLanguage.color }}
                />
                <strong>{activeLanguage.name}</strong>
                <span className="github-lang-footer-sep">·</span>
                <span className="github-lang-footer-pct">{activeLanguage.percentage.toFixed(2)}%</span>
                {!hoveredLang && (
                  <span className="github-lang-footer-context">across {TOTAL_REPOS} repos</span>
                )}
              </span>
            </div>
          </div>

          {/* Card 2: Achievements & Highlights */}
          <div className="github-subcard github-achievements-card" data-cursor="disable">
            <div className="github-subcard-body">
              <div className="github-subcard-header">
                <h3 className="github-subcard-title">Achievements</h3>
                <span className="github-subcard-meta">
                  <strong>{GITHUB_ACHIEVEMENTS.length}</strong> unlocked
                </span>
              </div>

              <div
                className="github-achievements-grid"
                onMouseLeave={() => setAchievementTooltip(null)}
              >
                {GITHUB_ACHIEVEMENTS.map(item => (
                  <button
                    type="button"
                    key={item.id}
                    className="github-achievement-item"
                    aria-label={item.description}
                    data-cursor="disable"
                    style={{ '--ach-accent': item.accent } as React.CSSProperties}
                    onMouseEnter={e => handleAchievementHover(e.currentTarget, item.description)}
                    onFocus={e => handleAchievementHover(e.currentTarget, item.description)}
                    onBlur={() => setAchievementTooltip(null)}
                  >
                    <span className="github-achievement-medallion">
                      <AchievementBadgeSvg id={item.id} />
                      {item.tier && (
                        <span className="github-achievement-tier">{item.tier}</span>
                      )}
                    </span>
                    <span className="github-achievement-name">{item.name}</span>
                  </button>
                ))}
              </div>
            </div>

            <div className="github-subcard-divider" aria-hidden="true" />

            <div className="github-highlights-section">
              <span className="github-highlights-label">Highlights</span>
              <div className="github-highlights-list">
                <div className="github-highlight-pill">
                  <svg
                    className="github-highlight-icon github-highlight-icon-dev"
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M6.5.75V2h3V.75a.75.75 0 0 1 1.5 0V2h1.25c.966 0 1.75.784 1.75 1.75V5h1.25a.75.75 0 0 1 0 1.5H14v3h1.25a.75.75 0 0 1 0 1.5H14v1.25A1.75 1.75 0 0 1 12.25 14H11v1.25a.75.75 0 0 1-1.5 0V14h-3v1.25a.75.75 0 0 1-1.5 0V14H3.75A1.75 1.75 0 0 1 2 12.25V11H.75a.75.75 0 0 1 0-1.5H2v-3H.75a.75.75 0 0 1 0-1.5H2V3.75C2 2.784 2.784 2 3.75 2H5V.75a.75.75 0 0 1 1.5 0Zm5.75 2.75h-8.5a.25.25 0 0 0-.25.25v8.5c0 .138.112.25.25.25h8.5a.25.25 0 0 0 .25-.25v-8.5a.25.25 0 0 0-.25-.25ZM5.75 5h4.5a.75.75 0 0 1 .75.75v4.5a.75.75 0 0 1-.75.75h-4.5a.75.75 0 0 1-.75-.75v-4.5A.75.75 0 0 1 5.75 5Zm.75 1.5v3h3v-3Z" />
                  </svg>
                  <span>Developer Program Member</span>
                </div>
                <div className="github-highlight-pill github-highlight-pro">
                  <svg
                    className="github-highlight-icon github-highlight-icon-pro"
                    width="15"
                    height="15"
                    viewBox="0 0 16 16"
                    fill="currentColor"
                    aria-hidden="true"
                  >
                    <path d="M8 .25a.75.75 0 0 1 .673.418l1.882 3.815 4.21.612a.75.75 0 0 1 .416 1.279l-3.046 2.97.719 4.192a.751.751 0 0 1-1.088.791L8 12.347l-3.766 1.98a.75.75 0 0 1-1.088-.79l.72-4.194L.818 6.374a.75.75 0 0 1 .416-1.28l4.21-.611L7.327.668A.75.75 0 0 1 8 .25Zm0 2.445L6.615 5.5a.75.75 0 0 1-.564.41l-3.097.45 2.24 2.184a.75.75 0 0 1 .216.664l-.528 3.084 2.769-1.456a.75.75 0 0 1 .698 0l2.77 1.456-.53-3.084a.75.75 0 0 1 .216-.664l2.24-2.183-3.096-.45a.75.75 0 0 1-.564-.41L8 2.694Z" />
                  </svg>
                  <span>GitHub</span>
                  <span className="github-pro-tag">PRO</span>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Achievement Floating Pill Tooltip Portal */}
        {achievementTooltip && typeof document !== 'undefined' && createPortal(
          <div
            role="tooltip"
            className="github-activity-tooltip"
            data-cursor="disable"
            style={{
              left: `${achievementTooltip.left}px`,
              top: `${achievementTooltip.top}px`,
              transform: `translate(-50%, ${achievementTooltip.placement === 'above' ? '-100%' : '0%'})`
            }}
          >
            {achievementTooltip.text}
          </div>,
          document.body
        )}
      </div>
    </section>
  );
};

export default GithubHeatmap;
