import { useCallback, useEffect, useState } from "react";

const CACHE_MS = 30 * 60 * 1000; // 30 minutes – keeps us well under GitHub's 60 req/hour limit

/** Fetches a public GitHub profile + repositories (no token needed) with a localStorage cache. */
function useGithubData(username) {
  const cacheKey = `gh-cache:${username}`;
  const [state, setState] = useState({ status: "loading", user: null, repos: [], error: "" });
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();

    // 1. Serve fresh cache if we have it
    try {
      const cached = JSON.parse(localStorage.getItem(cacheKey) || "null");
      if (cached && Date.now() - cached.time < CACHE_MS && attempt === 0) {
        setState({ status: "ready", user: cached.user, repos: cached.repos, error: "" });
        return () => controller.abort();
      }
    } catch (e) {
      /* ignore broken cache */
    }

    // 2. Otherwise fetch from the API
    setState((s) => ({ ...s, status: "loading", error: "" }));
    const api = (path) =>
      fetch(`https://api.github.com${path}`, {
        signal: controller.signal,
        headers: { Accept: "application/vnd.github+json" },
      }).then((res) => {
        if (res.status === 403 || res.status === 429) {
          throw new Error("GitHub's hourly request limit was reached. Please try again later.");
        }
        if (!res.ok) throw new Error(`GitHub responded with ${res.status}.`);
        return res.json();
      });

    Promise.all([
      api(`/users/${username}`),
      api(`/users/${username}/repos?per_page=100&sort=updated`),
    ])
      .then(([user, repos]) => {
        const slimUser = {
          login: user.login,
          name: user.name,
          avatar: user.avatar_url,
          bio: user.bio,
          location: user.location,
          followers: user.followers,
          following: user.following,
          publicRepos: user.public_repos,
          url: user.html_url,
          createdAt: user.created_at,
        };
        const slimRepos = repos
          .filter((r) => !r.fork)
          .map((r) => ({
            id: r.id,
            name: r.name,
            description: r.description,
            url: r.html_url,
            homepage: r.homepage,
            language: r.language,
            stars: r.stargazers_count,
            forks: r.forks_count,
            topics: r.topics || [],
            updatedAt: r.pushed_at || r.updated_at,
          }));
        try {
          localStorage.setItem(
            cacheKey,
            JSON.stringify({ time: Date.now(), user: slimUser, repos: slimRepos })
          );
        } catch (e) {
          /* storage full / unavailable */
        }
        setState({ status: "ready", user: slimUser, repos: slimRepos, error: "" });
      })
      .catch((err) => {
        if (err.name === "AbortError") return;
        setState({
          status: "error",
          user: null,
          repos: [],
          error: err.message || "Could not load GitHub data.",
        });
      });

    return () => controller.abort();
  }, [username, cacheKey, attempt]);

  const retry = useCallback(() => setAttempt((a) => a + 1), []);
  return { ...state, retry };
}

export default useGithubData;
