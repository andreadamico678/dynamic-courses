import { defineCollection, z } from 'astro:content';
import { glob } from 'astro/loaders';
import { docsLoader } from '@astrojs/starlight/loaders';
import { docsSchema } from '@astrojs/starlight/schema';
import { BACHELOR_COURSES } from './lib/courseRegistry.mjs';

const scope = process.env.COURSE_SCOPE || 'all';

function scopedDocsLoader() {
  if (scope === 'hub') {
    return glob({ base: './src/content/docs', pattern: 'index.mdx' });
  }
  if (scope !== 'all') {
    return glob({
      base: `./src/content/docs/${scope}`,
      pattern: '**/[^_]*.{md,mdx}',
    });
  }
  return docsLoader();
}

function scopedExamPapersLoader() {
  if (scope !== 'all') {
    const course = BACHELOR_COURSES[scope];
    if (!course?.examPapers) {
      return () => [];
    }
    const isFlat = course.examPapers.layout === 'flat';
    return glob({
      base: `./${course.examPapers.dir}`,
      pattern: isFlat ? ['[^_]*.md', '!README.md'] : ['*/[^_]*.md', '!*/README.md'],
    });
  }

  const enabled = Object.entries(BACHELOR_COURSES)
    .filter(([, course]) => Boolean(course.examPapers));

  if (enabled.length === 0) {
    return () => [];
  }

  const patterns = enabled.flatMap(([, course]) => {
    const rel = course.examPapers.dir.replace(/^courses\//, '');
    if (course.examPapers.layout === 'flat') {
      return [`${rel}/*.md`, `!${rel}/README.md`];
    }
    return [`${rel}/*/*.md`, `!${rel}/*/README.md`];
  });

  return glob({
    base: './courses',
    pattern: patterns,
  });
}

export const collections = {
  docs: defineCollection({
    loader: scopedDocsLoader(),
    schema: docsSchema(),
  }),
  examPapers: defineCollection({
    loader: scopedExamPapersLoader(),
    schema: z.object({}).passthrough(),
  }),
};
