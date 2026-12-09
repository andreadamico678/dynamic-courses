---
name: clean-authoring
description: >-
  Use when writing, rewriting, or auditing Dynamic Courses textbook chapters
  or part introductions (`00-introduction.mdx`) to keep Concept openings clean,
  definitions strictly ordered, and builds fast.
---

# Clean Chapter Authoring

1. **Read Before Referencing:** If summarizing or linking to an earlier chapter, read it first—never guess its numbers or assumptions.
2. **Keep `Concept` Tiny & Symbol-Free:** Explain what problem the chapter solves and its core options in plain words (`3–6` lines). Save symbols, equations, and trade-offs for Example and Theory.
3. **Explain Everything New in Order (`Theory`):**
   - If a concept, term, or symbol is not a prerequisite and was not explained in an earlier chapter, explain it explicitly before using it.
   - Never use forward-chapter terms (e.g., `tag comparator` before teaching tags).
   - Strip noisy redundant algebra, ungrounded external jargon, and patronizing parentheticals (`(Time)`).
4. **Verify Cleanly:**
   - Run `pnpm lint`.
   - Run `node scripts/build_courses.mjs --course=<course-slug>` for fast course-level checks (`pnpm build` for final full-site verification).
