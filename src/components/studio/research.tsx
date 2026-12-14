import Link from "next/link";
import { FileText, Sparkles } from "lucide-react";
import { researchPapers } from "@/data/research";
import { AskButton } from "./shell";

export function ResearchSection() {
  return (
    <section
      id="research"
      className="section shell research-section"
      aria-labelledby="research-heading"
    >
      <div className="section-heading">
        <div>
          <p className="eyebrow">RESEARCH / CONFERENCE MANUSCRIPTS</p>
          <h2 id="research-heading">
            Questions explored.
            <br />
            <span className="muted">Evidence shared.</span>
          </h2>
        </div>
        <p>
          Co-authored studies exploring how temporal context, privacy, and
          network conditions shape intelligent systems.
        </p>
      </div>
      <div className="research-grid">
        {researchPapers.map((paper) => (
          <article className="research-card" key={paper.slug}>
            <div className="research-card-meta">
              <span>{paper.conference}</span>
              <span className="research-status">{paper.status}</span>
            </div>
            <h3>
              <Link href={`/research/${paper.slug}`}>{paper.title}</Link>
            </h3>
            <p>{paper.summary}</p>
            <div className="research-topics">
              {paper.topics.map((topic) => (
                <span key={topic}>{topic}</span>
              ))}
            </div>
            <p className="research-authors">
              Co-authored by {paper.authors.join(", ")}
            </p>
            <div className="research-card-actions">
              <Link className="primary" href={`/research/${paper.slug}`}>
                Explore paper
              </Link>
              <a
                className="secondary"
                href={paper.pdf}
                target="_blank"
                rel="noreferrer"
              >
                <FileText size={16} aria-hidden="true" />
                Read PDF
              </a>
              <AskButton
                research={paper.slug}
                question={`Explain the methods and conference status of ${paper.title}.`}
                className="text-button"
              >
                <Sparkles size={16} aria-hidden="true" />
                Ask AI
              </AskButton>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
