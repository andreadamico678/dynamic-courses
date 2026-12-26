import path from 'node:path';
import { BACHELOR_COURSES, GITHUB_REPO_BLOB_BASE } from './courseRegistry.mjs';

export function getExamEnabledCourses(scope = 'all') {
  if (scope === 'hub' || scope === 'master') return [];
  if (scope !== 'all') {
    const course = BACHELOR_COURSES[scope];
    return course?.examPapers ? [{ slug: scope, course }] : [];
  }
  return Object.entries(BACHELOR_COURSES)
    .filter(([, course]) => Boolean(course.examPapers))
    .map(([slug, course]) => ({ slug, course }));
}

function classifyType(rawType = '') {
  const t = rawType.toLowerCase();
  if (t.includes('legacy')) return 'Legacy';
  if (t.includes('appello')) return 'Appello';
  if (t.includes('itinere')) return 'Itinere';
  if (t.includes('frammento')) return 'Frammento';
  if (t.includes('raccolta')) return 'Raccolta';
  if (t.includes('test')) return 'Test';
  return 'Other';
}

function extractMarkdownLink(value = '') {
  const m = value.match(/\[([^\]]+)\]\(([^)]+)\)/);
  if (!m) return { label: value.replace(/`/g, '').trim(), href: '' };
  return { label: m[1].trim(), href: m[2].trim() };
}

function resolveRepoGithubUrl(courseSlug, year, rawHref) {
  if (!rawHref) return '';
  if (/^https?:\/\//i.test(rawHref)) return rawHref;
  const course = BACHELOR_COURSES[courseSlug];
  if (!course?.examPapers) return '';
  const decoded = decodeURIComponent(rawHref);
  const absFromPaper = path.posix.join(course.examPapers.dir, year, decoded);
  const normalized = path.posix.normalize(absFromPaper);
  if (normalized.startsWith('..')) return '';
  const encodedPath = normalized
    .split('/')
    .map((seg) => encodeURIComponent(seg))
    .join('/');
  return `${GITHUB_REPO_BLOB_BASE}/${encodedPath}`;
}

/**
 * Parses a collection entry ID produced by our glob loader:
 *  - scoped build (COURSE_SCOPE=<slug>): "<year>/<paper>"
 *  - full dev build (COURSE_SCOPE=all):  "<slug>/context/exam_papers/<year>/<paper>"
 */
export function parseExamEntryId(id, scope = 'all') {
  const clean = id.replace(/\\/g, '/').replace(/\.md$/i, '');
  if (scope !== 'all' && BACHELOR_COURSES[scope]?.examPapers) {
    const course = BACHELOR_COURSES[scope];
    if (course.examPapers.layout === 'flat') {
      const ym = clean.match(/(20\d{2})/);
      return {
        courseSlug: scope,
        year: ym ? ym[1] : 'unknown_year',
        paperSlug: clean,
      };
    }
    const parts = clean.split('/');
    if (parts.length < 2) return null;
    return {
      courseSlug: scope,
      year: parts[0],
      paperSlug: parts.slice(1).join('/'),
    };
  }
  for (const [slug, course] of Object.entries(BACHELOR_COURSES)) {
    if (!course?.examPapers) continue;
    const rel = course.examPapers.dir.replace(/^courses\//, '');
    if (!clean.startsWith(`${rel}/`)) continue;
    const rest = clean.slice(rel.length + 1);
    if (course.examPapers.layout === 'flat') {
      const ym = rest.match(/(20\d{2})/);
      return {
        courseSlug: slug,
        year: ym ? ym[1] : 'unknown_year',
        paperSlug: rest,
      };
    }
    const parts = rest.split('/');
    if (parts.length < 2) continue;
    return {
      courseSlug: slug,
      year: parts[0],
      paperSlug: parts.slice(1).join('/'),
    };
  }
  return null;
}

export function getExamPaperHref(courseSlug, year, paperSlug, scope = 'all') {
  const base = scope === 'all' ? `/dynamic-courses/${courseSlug}` : `/dynamic-courses/${scope}`;
  return `${base}/exam-papers/${year}/${paperSlug}/`;
}

export function getExamIndexHref(courseSlug, scope = 'all') {
  const base = scope === 'all' ? `/dynamic-courses/${courseSlug}` : `/dynamic-courses/${scope}`;
  return `${base}/exam-papers/`;
}

export function parseExamPaper(entry, scope = 'all') {
  const idParts = parseExamEntryId(entry.id, scope);
  if (!idParts) return null;

  const { courseSlug, year, paperSlug } = idParts;
  const body = entry.body || '';
  const lines = body.split(/\r?\n/);

  const h1 = lines.find((l) => l.startsWith('# '));
  const title = h1 ? h1.slice(2).trim() : paperSlug;

  const meta = {};
  for (const line of lines.slice(0, 20)) {
    if (line.trim() === '---') break;
    const m = line.match(/^\s*-\s*\*\*([^*]+):\*\*\s*(.+)$/);
    if (m) meta[m[1].trim().toLowerCase()] = m[2].trim();
  }

  const filenameDate = paperSlug.match(/(20\d{2})_(\d{2})_(\d{2})/);
  const date = (meta['data'] || (filenameDate ? `${filenameDate[1]}-${filenameDate[2]}-${filenameDate[3]}` : '')).replace(/`/g, '').trim();

  let inferredType = 'Exam Paper';
  if (/^CA_TE_/i.test(paperSlug)) inferredType = 'Appello (RISC-V)';
  else if (/^CE_TE_/i.test(paperSlug)) inferredType = 'Legacy CE (MIPS / VHDL)';

  const type = (meta['tipo'] || inferredType).replace(/`/g, '').trim();
  const typeCategory = classifyType(type);
  const courseName = (meta['corso'] || BACHELOR_COURSES[courseSlug]?.label || '').trim();
  const verified = (meta['verifica visiva'] || '').trim();

  const src = extractMarkdownLink(meta['fonte originale'] || '');
  const sourceUrl = resolveRepoGithubUrl(courseSlug, year, src.href);

  const twin = extractMarkdownLink(meta['modulo gemello (ca)'] || '');
  const twinUrl = resolveRepoGithubUrl(courseSlug, year, twin.href);

  return {
    entry,
    courseSlug,
    year,
    paperSlug,
    title,
    date,
    type,
    typeCategory,
    courseName,
    verified,
    sourceLabel: src.label,
    sourceUrl,
    twinLabel: twin.label,
    twinUrl,
    href: getExamPaperHref(courseSlug, year, paperSlug, scope),
  };
}

export function sortExamPapers(papers) {
  return [...papers].sort((a, b) => {
    // Unknown year goes last
    if (a.year === 'unknown_year' && b.year !== 'unknown_year') return 1;
    if (b.year === 'unknown_year' && a.year !== 'unknown_year') return -1;
    const yr = b.year.localeCompare(a.year);
    if (yr !== 0) return yr;
    const dt = (b.date || '').localeCompare(a.date || '');
    if (dt !== 0) return dt;
    return a.paperSlug.localeCompare(b.paperSlug);
  });
}

export function groupPapersByYear(papers) {
  const map = new Map();
  for (const p of sortExamPapers(papers)) {
    if (!map.has(p.year)) map.set(p.year, []);
    map.get(p.year).push(p);
  }
  return [...map.entries()].map(([year, items]) => ({ year, items }));
}
