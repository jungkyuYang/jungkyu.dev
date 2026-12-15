type Account = {
  login: string;
  name: string | null;
  bio: string | null;
  public_repos: number;
  followers: number;
  following: number;
  avatar_url: string;
};
type Repository = {
  name: string;
  description: string | null;
  language: string | null;
  stargazers_count: number;
  updated_at: string;
  homepage: string | null;
};
type Activity = { repo: { name: string }; created_at: string };
type Org = { login: string };
async function readPublic<T>(path: string): Promise<T | null> {
  try {
    const response = await fetch('https://api.github.com/users/' + path, {
      headers: process.env.GH_TOKEN ? { Authorization: 'Bearer ' + process.env.GH_TOKEN } : {},
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    return response.ok ? await response.json() : null;
  } catch {
    return null;
  }
}
export async function publicProfile(name: string, page: number) {
  if (!/^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i.test(name) || name.includes('--')) return null;
  const [account, repos, activity, orgs] = await Promise.all([
    readPublic<Account>(name),
    readPublic<Repository[]>(name + '/repos?type=owner&sort=updated&per_page=30&page=' + page),
    readPublic<Activity[]>(name + '/events/public?per_page=1'),
    readPublic<Org[]>(name + '/orgs'),
  ]);
  return account ? { account, repos, latest: activity?.[0], orgs } : null;
}
