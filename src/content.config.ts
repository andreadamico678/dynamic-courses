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
    return glob({
      base: `./${course.examPapers.dir}`,
      pattern: ['*/[^_]*.md', '!*/README.md'],
    });
  }

  const enabledSlugs = Object.entries(BACHELOR_COURSES)
    .filter(([, course]) => Boolean(course.examPapers))
    .map(([slug]) => slug);

  if (enabledSlugs.length === 0) {
    return () => [];
  }

  const patterns = enabledSlugs.flatMap((slug) => [
    `${slug}/context/exam_papers/*/*.md`,
    `!${slug}/context/exam_papers/*/README.md`,
  ]);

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
