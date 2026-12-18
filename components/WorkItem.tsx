import Image from "next/image";
import type { Project } from "@/data/allProjects";
import { getProjectImage } from "@/lib/projectImage";
import Cover from "@/components/Cover";

export default function WorkItem({ p, i }: { p: Project; i: number }) {
  const img = getProjectImage(p.slug);
  const repoOnly = p.primary.href.includes("github.com");
  const live = p.primary.href && !repoOnly ? p.primary.href : "";
  const code = p.code?.href || (repoOnly ? p.primary.href : "");
  const target = live || code;

  const media = (
    <div className="ph">
      {img ? (
        <Image src={img} alt={p.alt ?? `${p.name} screenshot`} fill sizes="(max-width: 760px) 100vw, 480px" />
      ) : (
        <Cover index={i} />
      )}
    </div>
  );

  return (
    <div className="work-item">
      {target ? (
        <a href={target} target="_blank" rel="noopener noreferrer" className="work-link" tabIndex={-1}>
          {media}
        </a>
      ) : (
        media
      )}
      <div className="work-meta">
        <h3>{p.name}</h3>
      </div>
      <p>{p.summary}</p>
      <div className="work-links">
        {live && (
          <a href={live} target="_blank" rel="noopener noreferrer">Live ↗</a>
        )}
        {code && (
          <a href={code} target="_blank" rel="noopener noreferrer" aria-label={p.code?.aria}>Code ↗</a>
        )}
      </div>
    </div>
  );
}
