import { useMemo, useState } from "react";
import {
  FaGithub,
  FaStar,
  FaCodeBranch,
  FaBook,
  FaUsers,
  FaMapMarkerAlt,
  FaSearch,
  FaExternalLinkAlt,
  FaRedo,
  FaCode,
  FaCalendarAlt,
} from "react-icons/fa";
import "./GitHub.css";
import useGithubData from "../hooks/useGithubData";
import Reveal from "../components/Reveal";
import Counter from "../components/Counter";
import SectionHeading from "../components/SectionHeading";
import Footer from "../Footer/footer";

const USERNAME = "HARISHKALAIK";

const LANG_COLORS = {
  Java: "#b07219",
  JavaScript: "#f1e05a",
  TypeScript: "#3178c6",
  HTML: "#e34c26",
  CSS: "#663399",
  SCSS: "#c6538c",
  Python: "#3572a5",
  "C#": "#178600",
  Kotlin: "#a97bff",
  PHP: "#4f5d95",
  Vue: "#41b883",
  Shell: "#89e051",
  Dart: "#00b4ab",
  "Jupyter Notebook": "#da5b0b",
};
const langColor = (lang) => LANG_COLORS[lang] || "#8b8b94";

const rtf = new Intl.RelativeTimeFormat("en", { numeric: "auto" });
function timeAgo(iso) {
  const diff = (new Date(iso).getTime() - Date.now()) / 1000;
  const units = [
    ["year", 31536000],
    ["month", 2592000],
    ["week", 604800],
    ["day", 86400],
    ["hour", 3600],
    ["minute", 60],
  ];
  for (const [unit, secs] of units) {
    if (Math.abs(diff) >= secs) return rtf.format(Math.round(diff / secs), unit);
  }
  return "just now";
}

const SORTS = {
  updated: { label: "Recently updated", fn: (a, b) => new Date(b.updatedAt) - new Date(a.updatedAt) },
  stars: { label: "Most stars", fn: (a, b) => b.stars - a.stars || b.forks - a.forks },
  name: { label: "Name (A–Z)", fn: (a, b) => a.name.localeCompare(b.name) },
};

function SkeletonGrid() {
  return (
    <div className="gh-repos">
      {Array.from({ length: 6 }).map((_, i) => (
        <div className="gh-repo gh-skeleton" key={i}>
          <span className="sk sk-title" />
          <span className="sk sk-line" />
          <span className="sk sk-line short" />
          <span className="sk sk-meta" />
        </div>
      ))}
    </div>
  );
}

function GitHub() {
  const { status, user, repos, error, retry } = useGithubData(USERNAME);
  const [query, setQuery] = useState("");
  const [lang, setLang] = useState("All");
  const [sort, setSort] = useState("updated");

  const stats = useMemo(() => {
    const counts = {};
    let stars = 0;
    let forks = 0;
    repos.forEach((r) => {
      stars += r.stars;
      forks += r.forks;
      if (r.language) counts[r.language] = (counts[r.language] || 0) + 1;
    });
    const total = Object.values(counts).reduce((a, b) => a + b, 0) || 1;
    const languages = Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .map(([name, count]) => ({ name, count, pct: (count / total) * 100 }));
    return { stars, forks, languages };
  }, [repos]);

  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return repos
      .filter((r) => lang === "All" || r.language === lang)
      .filter(
        (r) =>
          !q ||
          r.name.toLowerCase().includes(q) ||
          (r.description || "").toLowerCase().includes(q) ||
          r.topics.some((t) => t.includes(q))
      )
      .sort(SORTS[sort].fn);
  }, [repos, query, lang, sort]);

  return (
    <>
      <section className="gh">
        <SectionHeading
          eyebrow="Open source"
          title="GitHub Activity"
          subtitle="Live data pulled straight from my GitHub profile. It updates automatically whenever I push new code."
        />

        {status === "error" && (
          <Reveal className="gh-error" variant="zoom">
            <FaGithub className="gh-error-icon" />
            <h3>Couldn't load GitHub data</h3>
            <p>{error}</p>
            <div className="gh-error-actions">
              <button type="button" className="btn btn-primary" onClick={retry}>
                <FaRedo /> Try again
              </button>
              <a
                href={`https://github.com/${USERNAME}`}
                target="_blank"
                rel="noreferrer"
                className="btn btn-outline"
              >
                <FaGithub /> Open GitHub profile
              </a>
            </div>
          </Reveal>
        )}

        {status === "loading" && (
          <>
            <div className="gh-top">
              <div className="gh-profile gh-skeleton">
                <span className="sk sk-avatar" />
                <span className="sk sk-title" />
                <span className="sk sk-line" />
              </div>
              <div className="gh-stats">
                {Array.from({ length: 4 }).map((_, i) => (
                  <div className="gh-stat gh-skeleton" key={i}>
                    <span className="sk sk-title" />
                  </div>
                ))}
              </div>
            </div>
            <SkeletonGrid />
          </>
        )}

        {status === "ready" && user && (
          <>
            {/* ============ PROFILE + STATS ============ */}
            <div className="gh-top">
              <Reveal className="gh-profile" variant="left">
                <div className="gh-avatar">
                  <img src={user.avatar} alt={user.name || user.login} />
                </div>
                <h3>{user.name || user.login}</h3>
                <a href={user.url} target="_blank" rel="noreferrer" className="gh-login">
                  @{user.login}
                </a>
                {user.bio && <p className="gh-bio">{user.bio}</p>}
                <ul className="gh-facts">
                  <li>
                    <FaUsers /> <strong>{user.followers}</strong> followers ·{" "}
                    <strong>{user.following}</strong> following
                  </li>
                  {user.location && (
                    <li>
                      <FaMapMarkerAlt /> {user.location}
                    </li>
                  )}
                  <li>
                    <FaCalendarAlt /> Joined{" "}
                    {new Date(user.createdAt).toLocaleDateString("en", {
                      month: "short",
                      year: "numeric",
                    })}
                  </li>
                </ul>
                <a href={user.url} target="_blank" rel="noreferrer" className="btn btn-primary gh-follow">
                  <FaGithub /> Follow on GitHub
                </a>
              </Reveal>

              <div className="gh-right">
                <div className="gh-stats">
                  {[
                    { icon: FaBook, label: "Public repos", value: user.publicRepos },
                    { icon: FaStar, label: "Total stars", value: stats.stars },
                    { icon: FaCodeBranch, label: "Total forks", value: stats.forks },
                    { icon: FaCode, label: "Languages", value: stats.languages.length },
                  ].map(({ icon: Icon, label, value }, i) => (
                    <Reveal key={label} className="gh-stat" variant="up" delay={i * 90}>
                      <Icon className="gh-stat-icon" />
                      <strong>
                        <Counter end={value} duration={1400} />
                      </strong>
                      <span>{label}</span>
                    </Reveal>
                  ))}
                </div>

                {stats.languages.length > 0 && (
                  <Reveal className="gh-langs" variant="up" delay={200}>
                    <div className="gh-langs-head">
                      <h4>Top languages</h4>
                      <small>by number of repositories</small>
                    </div>
                    <div className="gh-lang-bar">
                      {stats.languages.map((l, i) => (
                        <span
                          key={l.name}
                          style={{
                            "--w": `${l.pct}%`,
                            "--i": i,
                            background: langColor(l.name),
                          }}
                          title={`${l.name}: ${Math.round(l.pct)}%`}
                        />
                      ))}
                    </div>
                    <ul className="gh-lang-legend">
                      {stats.languages.slice(0, 8).map((l) => (
                        <li key={l.name}>
                          <span className="gh-dot" style={{ background: langColor(l.name) }} />
                          {l.name} <em>{Math.round(l.pct)}%</em>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </div>

            {/* ============ REPOSITORIES ============ */}
            <div className="gh-repos-head">
              <h3>
                Repositories <span>{visible.length}</span>
              </h3>
              <div className="gh-controls">
                <label className="gh-search">
                  <FaSearch />
                  <input
                    type="search"
                    placeholder="Search repositories…"
                    value={query}
                    onChange={(e) => setQuery(e.target.value)}
                    aria-label="Search repositories"
                  />
                </label>
                <select
                  className="gh-sort"
                  value={sort}
                  onChange={(e) => setSort(e.target.value)}
                  aria-label="Sort repositories"
                >
                  {Object.entries(SORTS).map(([key, s]) => (
                    <option key={key} value={key}>
                      {s.label}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            <div className="gh-filters" role="tablist" aria-label="Filter by language">
              {["All", ...stats.languages.map((l) => l.name)].map((name) => (
                <button
                  key={name}
                  type="button"
                  className={`gh-filter ${lang === name ? "is-active" : ""}`}
                  onClick={() => setLang(name)}
                  aria-pressed={lang === name}
                >
                  {name !== "All" && <span className="gh-dot" style={{ background: langColor(name) }} />}
                  {name}
                </button>
              ))}
            </div>

            {visible.length === 0 ? (
              <p className="gh-empty">No repositories match your search.</p>
            ) : (
              <div className="gh-repos">
                {visible.map((r, i) => (
                  <a
                    key={r.id}
                    href={r.url}
                    target="_blank"
                    rel="noreferrer"
                    className="gh-repo"
                    style={{ "--i": Math.min(i, 12) }}
                  >
                    <div className="gh-repo-top">
                      <FaBook className="gh-repo-icon" />
                      <h4>{r.name}</h4>
                      <FaExternalLinkAlt className="gh-repo-ext" />
                    </div>
                    <p>{r.description || "No description provided."}</p>
                    {r.topics.length > 0 && (
                      <div className="gh-topics">
                        {r.topics.slice(0, 3).map((t) => (
                          <span key={t}>{t}</span>
                        ))}
                      </div>
                    )}
                    <div className="gh-repo-meta">
                      {r.language && (
                        <span>
                          <span className="gh-dot" style={{ background: langColor(r.language) }} />
                          {r.language}
                        </span>
                      )}
                      <span>
                        <FaStar /> {r.stars}
                      </span>
                      <span>
                        <FaCodeBranch /> {r.forks}
                      </span>
                      <span className="gh-updated">Updated {timeAgo(r.updatedAt)}</span>
                    </div>
                  </a>
                ))}
              </div>
            )}
          </>
        )}
      </section>
      <Footer />
    </>
  );
}

export default GitHub;
