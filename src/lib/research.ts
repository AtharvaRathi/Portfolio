import { researchPapers } from "@/data/research";
import { projects } from "@/data/editorial";
import type { Turn } from "./assistant";
const normalize = (value: string) =>
  value
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, " ")
    .trim();
const mentioned = (text: string) =>
  researchPapers.filter((paper) =>
    [paper.slug, paper.title, paper.shortTitle, ...paper.aliases].some(
      (alias) => ` ${normalize(text)} `.includes(` ${normalize(alias)} `),
    ),
  );

export function answerFromResearch(
  question: string,
  researchSlug?: string,
  history: Turn[] = [],
) {
  const q = question.toLowerCase();
  const named = mentioned(question);
  const generic =
    /\bresearch\b|\bpapers?\b|manuscripts?|publications?|conferences?|publish/.test(
      q,
    );
  const followup =
    /\b(it|its|this|that|they|their|these|those)\b|status|accept|present|submit|method|findings?|results?|limitation|authors?/.test(
      q,
    );
  const active = researchPapers.find((paper) => paper.slug === researchSlug);
  const previous = [...history]
    .reverse()
    .map((turn) => ({
      papers: mentioned(turn.content),
      project: projects.some((project) =>
        [project.name, project.slug, ...project.aliases].some((alias) =>
          ` ${normalize(turn.content)} `.includes(` ${normalize(alias)} `),
        ),
      ),
    }))
    .find((topic) => topic.papers.length || topic.project);
  const currentTopicIsProject = previous?.project && !previous.papers.length;
  const papers = named.length
    ? named
    : active && followup && !currentTopicIsProject
      ? [active]
      : generic
        ? researchPapers
        : followup && previous?.papers.length
          ? previous.papers
          : [];
  if (!papers.length) return null;
  return {
    answer: papers
      .map((paper) => {
        const detail = /author|coauthor/.test(q)
          ? `Named authors: ${paper.authors.join(", ")}.`
          : /limitation|caveat|real.world|field/.test(q)
            ? paper.limitations.join("\n\n")
            : /method|approach|pipeline|architecture|how|models?/.test(q)
              ? paper.methodology.join("\n\n")
              : /results?|findings?|accuracy|\bf1\b|privacy budget|performance|epsilon|metrics/.test(
                    q,
                  )
                ? paper.findings.join("\n\n") + "\n\n" + paper.results.note
                : /status|accept|present|submit|publish|decision|doi|proceedings/.test(
                      q,
                    )
                  ? ""
                  : paper.summary;
        return `${paper.title}\n\n${paper.statusDetail}${detail ? "\n\n" + detail : ""}`;
      })
      .join("\n\n"),
    sources: papers.flatMap((paper) => [
      { label: paper.shortTitle, href: `/research/${paper.slug}` },
      { label: `${paper.conference} manuscript PDF`, href: paper.pdf },
    ]),
  };
}
