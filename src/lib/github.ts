export interface RepoStats {
  stars: number;
  issues: number;
  contributors: number;
  pushedAt: Date;
}

const cache = new Map<string, Promise<RepoStats | null>>();

async function api(path: string) {
  const token = process.env.GITHUB_TOKEN;
  const res = await fetch(`https://api.github.com/repos/${path}`, {
    headers: {
      accept: 'application/vnd.github+json',
      ...(token && { authorization: `Bearer ${token}` }),
    },
    signal: AbortSignal.timeout(10_000),
  });
  if (!res.ok) throw new Error(`${res.status}`);
  return res.status === 204 ? [] : res.json(); // 204: άδειο repo, χωρίς contributors
}

async function load(repo: string): Promise<RepoStats | null> {
  try {
    const [info, pulls, contributors] = await Promise.all([
      api(repo),
      api(`${repo}/pulls?state=open&per_page=100`),
      api(`${repo}/contributors?per_page=100`),
    ]);
    return {
      stars: info.stargazers_count,
      issues: Math.max(0, info.open_issues_count - pulls.length), // το GitHub μετρά και τα PR ως issues
      contributors: contributors.length,
      pushedAt: new Date(info.pushed_at),
    };
  } catch (error) {
    // Αν το GitHub δεν απαντά, το site χτίζεται κανονικά χωρίς αριθμούς.
    console.warn(`Χωρίς στατιστικά για ${repo}: ${error}`);
    return null;
  }
}

export function repoStats(repo: string) {
  if (!cache.has(repo)) cache.set(repo, load(repo));
  return cache.get(repo)!;
}
