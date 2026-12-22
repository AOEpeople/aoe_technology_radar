import styles from "./RepoUsage.module.css";

import { getLabel } from "@/lib/data";
import { Repo } from "@/lib/types";
import { cn } from "@/lib/utils";

const UNKNOWN = "";

// Newest version first (numeric per part), unknown last.
function compareVersions(a: string, b: string) {
  if (a === UNKNOWN || b === UNKNOWN) return a === UNKNOWN ? 1 : -1;
  const pa = a.split(".").map(Number);
  const pb = b.split(".").map(Number);
  for (let i = 0; i < Math.max(pa.length, pb.length); i++) {
    const diff = (pb[i] || 0) - (pa[i] || 0);
    if (diff) return diff;
  }
  return b.localeCompare(a);
}

export function groupByVersion(repos: Repo[]): [string, Repo[]][] {
  const groups = new Map<string, Repo[]>();
  for (const repo of repos) {
    // a repo is listed under each version it uses (e.g. Scala cross-builds)
    const keys = repo.versions?.length
      ? repo.versions
      : [repo.version || UNKNOWN];
    for (const key of new Set(keys)) {
      groups.set(key, [...(groups.get(key) || []), repo]);
    }
  }
  return [...groups.entries()]
    .map(([v, list]): [string, Repo[]] => [
      v,
      list.sort((a, b) => a.name.localeCompare(b.name)),
    ])
    .sort(([a], [b]) => compareVersions(a, b));
}

interface RepoUsageProps {
  repos?: Repo[];
  className?: string;
}

export function RepoUsage({ repos, className }: RepoUsageProps) {
  if (!repos?.length) return null;

  const groups = groupByVersion(repos);
  const label = getLabel("repositories").replace(
    "{count}",
    String(repos.length),
  );

  return (
    <section className={cn(styles.repoUsage, className)}>
      <h3 className={styles.title}>{label}</h3>
      {groups.map(([version, list]) => (
        <details key={version || "unknown"} className={styles.group}>
          <summary className={styles.summary}>
            <span className={styles.version}>
              {version || getLabel("unknownVersion")}
            </span>
            <span className={styles.count}>{list.length}</span>
          </summary>
          <ul className={styles.list}>
            {list.map((repo) => (
              <li key={repo.name}>
                <a
                  className={styles.link}
                  href={repo.url}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  {repo.name}
                </a>
              </li>
            ))}
          </ul>
        </details>
      ))}
    </section>
  );
}
