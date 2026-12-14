import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Download, FileText, Sparkles } from "lucide-react";
import { researchPapers, researchAffiliation } from "@/data/research";
import { projects } from "@/data/editorial";
import { AskButton } from "@/components/studio/shell";

export function generateStaticParams() {
  return researchPapers.map((paper) => ({ slug: paper.slug }));
}
export function generateMetadata({
  params,
}: {
  params: { slug: string };
}): Metadata {
  const paper = researchPapers.find((p) => p.slug === params.slug);
  if (!paper) return {};
  return {
    title: paper.title,
    description: `${paper.statusDetail} ${paper.summary}`,
    alternates: { canonical: `/research/${paper.slug}` },
    openGraph: {
      title: paper.title,
      description: `${paper.statusDetail} ${paper.summary}`,
      url: `/research/${paper.slug}`,
      type: "article",
    },
    other: {
      citation_title: paper.title,
      citation_author: paper.authors,
      citation_pdf_url: `https://atharvarathi.com${paper.pdf}`,
    },
  };
}
export default function Paper({ params }: { params: { slug: string } }) {
  const paper = researchPapers.find((p) => p.slug === params.slug);
  if (!paper) notFound();
  const relatedProject = projects.find((p) => p.slug === paper.relatedProject);
  return (
    <main id="main" className="shell research-detail">
      <Link className="back-link" href="/#research">
        All research
      </Link>
      <article>
        <header className="research-detail-heading">
          <p className="eyebrow">CO-AUTHORED RESEARCH / MANUSCRIPT</p>
          <h1>{paper.title}</h1>
          <p className="research-detail-summary">{paper.summary}</p>
          <div className="research-topics">
            {paper.topics.map((topic) => (
              <span key={topic}>{topic}</span>
            ))}
          </div>
          <div className="research-conference">
            <div>
              <p className="eyebrow">CONFERENCE STATUS</p>
              <h2>{paper.conference}</h2>
            </div>
            <div>
              <span className="research-status">{paper.status}</span>
              <p>{paper.statusDetail}</p>
            </div>
          </div>
          <p className="research-byline">
            <strong>Named authors:</strong> {paper.authors.join(", ")}
          </p>
          <p className="research-affiliation">{researchAffiliation}</p>
          <p className="research-status-date">
            Conference status updated 14 December 2026
          </p>
          <div className="button-row">
            <a
              className="primary"
              href={paper.pdf}
              target="_blank"
              rel="noreferrer"
            >
              <FileText size={17} aria-hidden="true" />
              Read manuscript
            </a>
            <a className="secondary" href={paper.pdf} download>
              <Download size={17} aria-hidden="true" />
              Download PDF
            </a>
            <AskButton
              research={paper.slug}
              question={`Explain the methods and conference status of ${paper.title}.`}
            >
              <Sparkles size={17} aria-hidden="true" />
              Discuss with AI
            </AskButton>
          </div>
        </header>
        <div className="research-body">
          <section>
            <p className="eyebrow">THE RESEARCH QUESTION</p>
            <h2>{paper.question}</h2>
          </section>
          <section>
            <p className="eyebrow">METHODOLOGY</p>
            <h2>How the study is structured</h2>
            <ol className="research-methods">
              {paper.methodology.map((method) => (
                <li key={method}>{method}</li>
              ))}
            </ol>
          </section>
          <section>
            <p className="eyebrow">EVALUATION SCOPE</p>
            <h2>The setting behind the results</h2>
            <p>{paper.evaluation}</p>
          </section>
          <section>
            <p className="eyebrow">MANUSCRIPT-REPORTED FINDINGS</p>
            <h2>What the study reports</h2>
            <ul className="research-findings">
              {paper.findings.map((finding) => (
                <li key={finding}>{finding}</li>
              ))}
            </ul>
            <div
              className="research-table-wrap"
              role="region"
              aria-label={paper.results.caption}
              tabIndex={0}
            >
              <table className="research-table">
                <caption>{paper.results.caption}</caption>
                <thead>
                  <tr>
                    {paper.results.columns.map((column) => (
                      <th scope="col" key={column}>
                        {column}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody>
                  {paper.results.rows.map((row, i) => (
                    <tr key={i}>
                      {row.map((cell, j) =>
                        j === 0 ? (
                          <th scope="row" key={j}>
                            {cell}
                          </th>
                        ) : (
                          <td key={j}>{cell}</td>
                        ),
                      )}
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="research-result-note">{paper.results.note}</p>
          </section>
          <section className="research-limitations">
            <p className="eyebrow">LIMITATIONS & INTERPRETATION</p>
            <h2>Where the evidence ends</h2>
            <ul>
              {paper.limitations.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </section>
          {relatedProject && (
            <section className="research-related">
              <p className="eyebrow">RELATED IMPLEMENTATION</p>
              <h2>{relatedProject.name}</h2>
              <p>
                Explore the implementation context alongside this research
                manuscript.
              </p>
              <Link
                className="secondary"
                href={`/projects/${relatedProject.slug}`}
              >
                Explore related project
              </Link>
            </section>
          )}
          <div className="research-source">
            <FileText size={21} aria-hidden="true" />
            <div>
              <h3>Read the complete manuscript</h3>
              <p>
                The supplied PDF contains the full methods, figures, tables, and
                references. No DOI or proceedings publication is claimed.
              </p>
              <a href={paper.pdf} target="_blank" rel="noreferrer">
                Open manuscript PDF
              </a>
            </div>
          </div>
        </div>
      </article>
    </main>
  );
}
