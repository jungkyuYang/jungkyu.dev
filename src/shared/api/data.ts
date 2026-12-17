import { cache } from 'react';

import { unstable_cache } from 'next/cache';

const revalidate = 60;
const MINUTES_5 = 60 * 5;
const HOURS_1 = 60 * 60;
const HOURS_12 = 60 * 60 * 12;

export interface GitHubUser {
  login?: string;
  name?: string | null;
  avatar_url?: string;
  bio?: string | null;
  email?: string | null;
  blog?: string | null;
  html_url?: string;
  public_repos?: number;
  followers?: number;
  following?: number;
  [key: string]: unknown;
}

export interface GitHubSocialAccount {
  provider: string;
  url: string;
}

export interface GitHubRepo {
  id?: number;
  name: string;
  full_name?: string;
  description?: string | null;
  html_url?: string;
  homepage?: string | null;
  live_url?: string;
  language?: string | null;
  stargazers_count?: number;
  forks_count?: number;
  fork?: boolean;
  created_at?: string;
  updated_at?: string;
  pushed_at?: string;
  topics?: string[];
  owner?: {
    login?: string;
    avatar_url?: string;
  };
  [key: string]: unknown;
}

export interface GitHubOrganizationNode {
  name: string | null;
  websiteUrl: string | null;
  url: string;
  avatarUrl: string;
  description: string | null;
}

export interface GitHubOrganizationsResponse {
  data: {
    user: {
      organizations: {
        nodes: GitHubOrganizationNode[];
      };
    } | null;
  };
}

export interface GitHubEvent {
  id?: string;
  type?: string;
  created_at?: string;
  repo?: {
    id?: number;
    name?: string;
    url?: string;
  };
  payload?: {
    commits?: Array<{ message?: string }>;
    action?: string;
    ref?: string;
    [key: string]: unknown;
  };
  [key: string]: unknown;
}

interface NextjsReleaseInfo {
  tagName?: string;
  updatedAt?: string;
}

interface TrafficViewEntry {
  timestamp: string;
  uniques: number;
}

interface DependabotAlert {
  state: string;
  security_advisory: {
    severity: string;
  };
}

const getGitHubHeaders = (): HeadersInit => {
  const token = process.env.GH_TOKEN;
  return token ? { Authorization: `Bearer ${token}` } : {};
};

const extractNextLink = (linkHeader: string | null): string | undefined => {
  if (!linkHeader) return undefined;
  return linkHeader.split(',').find((link) => link.includes('rel="next"'));
};

export const getUser = cache(async (username: string): Promise<GitHubUser> => {
  const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}`, {
    headers: getGitHubHeaders(),
    next: { revalidate },
  });

  if (!res.ok) {
    console.error('GitHub API returned an error for user.', res.status, res.statusText);
    return {};
  }

  return (await res.json()) as GitHubUser;
});

export async function getRepos(username: string): Promise<GitHubRepo[]> {
  const res = await fetch(`https://api.github.com/users/${encodeURIComponent(username)}/repos`, {
    headers: getGitHubHeaders(),
    next: { revalidate: HOURS_1 },
  });
  if (!res.ok) {
    console.error('GitHub API returned an error.', res.status, res.statusText);
    return [];
  }
  const data: unknown = await res.json();
  return Array.isArray(data) ? (data as GitHubRepo[]) : [];
}

export async function getSocialAccounts(username: string): Promise<GitHubSocialAccount[]> {
  const res = await fetch(
    `https://api.github.com/users/${encodeURIComponent(username)}/social_accounts`,
    {
      headers: getGitHubHeaders(),
      next: { revalidate: HOURS_12 },
    },
  );
  if (!res.ok) {
    console.error('GitHub API returned an error for social accounts.', res.status, res.statusText);
    return [];
  }
  const data: unknown = await res.json();
  return Array.isArray(data) ? (data as GitHubSocialAccount[]) : [];
}

export const getPinnedRepos = unstable_cache(
  async (username: string): Promise<string[]> => {
    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getGitHubHeaders(),
        },
        body: JSON.stringify({
          query: `query($login: String!) {
            user(login: $login) {
              pinnedItems(first: 6, types: REPOSITORY) {
                nodes {
                  ... on Repository { name }
                }
              }
            }
          }`,
          variables: { login: username },
        }),
      });

      if (!res.ok) {
        console.error('GitHub graphql returned an error.', res.status, res.statusText);
        return [];
      }

      const pinned = (await res.json()) as {
        data?: { user?: { pinnedItems?: { nodes?: Array<{ name?: string }> } } };
      };

      const nodes = pinned?.data?.user?.pinnedItems?.nodes;
      if (!nodes) {
        return [];
      }

      return nodes.map((node) => node.name).filter((name): name is string => Boolean(name));
    } catch (error) {
      console.error('getPinnedRepos unexpected error:', error);
      return [];
    }
  },
  ['getPinnedRepos'],
  { revalidate: HOURS_12 },
);

const EMPTY_ORGS: GitHubOrganizationsResponse = {
  data: { user: { organizations: { nodes: [] } } },
};

export const getUserOrganizations = unstable_cache(
  async (username: string): Promise<GitHubOrganizationsResponse> => {
    try {
      const res = await fetch('https://api.github.com/graphql', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          ...getGitHubHeaders(),
        },
        body: JSON.stringify({
          query: `query($login: String!) {
            user(login: $login) {
              organizations(first: 6) {
                nodes { name websiteUrl url avatarUrl description }
              }
            }
          }`,
          variables: { login: username },
        }),
      });

      const orgs = (await res.json()) as GitHubOrganizationsResponse;

      if (!res.ok) {
        console.error('GitHub graphql returned an error.', res.status, res.statusText, orgs);
        return EMPTY_ORGS;
      }

      if (!orgs?.data?.user) {
        return EMPTY_ORGS;
      }

      return orgs;
    } catch (error) {
      console.error('getUserOrganizations unexpected error:', error);
      return EMPTY_ORGS;
    }
  },
  ['getUserOrganizations'],
  { revalidate: HOURS_12 },
);

export const getVercelProjects = async (): Promise<{
  projects: Array<Record<string, unknown>>;
}> => {
  if (!process.env.VC_TOKEN) {
    return { projects: [] };
  }
  const res = await fetch('https://api.vercel.com/v9/projects', {
    headers: { Authorization: `Bearer ${process.env.VC_TOKEN}` },
    next: { revalidate: HOURS_12 },
  });
  if (!res.ok) {
    console.error('Vercel API returned an error.', res.status, res.statusText);
    return { projects: [] };
  }
  return (await res.json()) as { projects: Array<Record<string, unknown>> };
};

/** Cache revalidated every 12 hours. */
export const getNextjsLatestRelease = unstable_cache(
  async (): Promise<NextjsReleaseInfo> => {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getGitHubHeaders(),
      },
      next: { revalidate: HOURS_12 },
      body: JSON.stringify({
        query: `{
          repository(name: "next.js", owner: "vercel") {
            latestRelease {
              tagName
              updatedAt
            }
          }
        }`,
      }),
    });
    if (!res.ok) {
      console.error('GitHub API returned an error.', res.status, res.statusText);
      return {};
    }
    const nextjsLatest = (await res.json()) as {
      data?: { repository?: { latestRelease?: { tagName?: string; updatedAt?: string } } };
    };
    const latest = nextjsLatest.data?.repository?.latestRelease;
    if (!latest?.tagName) return {};

    return {
      tagName: latest.tagName.replace('v', ''),
      updatedAt: latest.updatedAt,
    };
  },
  ['getNextjsLatestRelease'],
  { revalidate: HOURS_1 },
);

export const getRepositoryPackageJson = unstable_cache(
  async (username: string, reponame: string): Promise<Record<string, unknown> | null> => {
    const res = await fetch('https://api.github.com/graphql', {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        ...getGitHubHeaders(),
      },
      body: JSON.stringify({
        query: `query($owner: String!, $name: String!) {
          repository(name: $name, owner: $owner) {
            object(expression: "HEAD:package.json") {
              ... on Blob { text }
            }
          }
        }`,
        variables: { owner: username, name: reponame },
      }),
    });
    const response = (await res.json()) as {
      data?: { repository?: { object?: { text?: string } } };
    };
    try {
      const rawText = response.data?.repository?.object?.text;
      if (!rawText) return null;
      return JSON.parse(rawText) as Record<string, unknown>;
    } catch (error) {
      console.error('Error parsing package.json', username, reponame, error);
      return null;
    }
  },
  ['getRepositoryPackageJson'],
  { revalidate: HOURS_1 },
);

export const getRecentUserActivity = async (username: string): Promise<GitHubEvent[]> => {
  const encodedUser = encodeURIComponent(username);
  const res = await fetch(`https://api.github.com/users/${encodedUser}/events?per_page=100`, {
    headers: getGitHubHeaders(),
    next: { revalidate: MINUTES_5 },
  });
  const firstPage: unknown = await res.json();

  if (!res.ok || !Array.isArray(firstPage)) {
    console.error('GitHub API /users returned an error.', res.status, res.statusText, firstPage);
    return [];
  }

  const events: GitHubEvent[] = [...(firstPage as GitHubEvent[])];
  let nextLink = extractNextLink(res.headers.get('link'));
  let page = 2;

  while (nextLink) {
    const nextRes = await fetch(
      `https://api.github.com/users/${encodedUser}/events?per_page=100&page=${page}`,
      {
        headers: getGitHubHeaders(),
        next: { revalidate: MINUTES_5 },
      },
    );
    if (!nextRes.ok) break;
    const nextResponse: unknown = await nextRes.json();
    if (!Array.isArray(nextResponse)) break;
    events.push(...(nextResponse as GitHubEvent[]));
    nextLink = extractNextLink(nextRes.headers.get('link'));
    page++;
  }

  return events;
};

export const getTrafficPageViews = async (
  username: string,
  reponame: string,
): Promise<{ sumUniques: number; todayUniques: number }> => {
  const res = await fetch(
    `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(reponame)}/traffic/views`,
    {
      headers: getGitHubHeaders(),
      next: { revalidate: HOURS_1 },
    },
  );
  const response = (await res.json()) as { uniques?: number; views?: TrafficViewEntry[] };

  const sumUniques = response.uniques || 0;
  const today = new Date().toISOString().slice(0, 10);
  const todayUniques = response.views?.find((day) => day.timestamp.startsWith(today))?.uniques || 0;

  return { sumUniques, todayUniques };
};

export const getDependabotAlerts = unstable_cache(
  async (username: string, reponame: string): Promise<Record<string, number>> => {
    const res = await fetch(
      `https://api.github.com/repos/${encodeURIComponent(username)}/${encodeURIComponent(reponame)}/dependabot/alerts`,
      {
        headers: getGitHubHeaders(),
        next: { revalidate: HOURS_12 },
      },
    );

    const response: unknown = await res.json();
    if (!Array.isArray(response)) {
      return {};
    }

    return (response as DependabotAlert[]).reduce<Record<string, number>>((acc, alert) => {
      if (alert.state === 'open') {
        const severity = alert.security_advisory.severity;
        acc[severity] = (acc[severity] ?? 0) + 1;
      }
      return acc;
    }, {});
  },
  ['getDependabotAlerts'],
  { revalidate: HOURS_12 },
);

export const checkAppJsxExistence = unstable_cache(
  async (
    repoOwner: string,
    repoName: string,
  ): Promise<{ isRouterPages: boolean; isRouterApp: boolean }> => {
    const owner = encodeURIComponent(repoOwner);
    const repo = encodeURIComponent(repoName);
    const urlPagesApp = `https://api.github.com/repos/${owner}/${repo}/contents/pages/_app.jsx`;
    const urlAppLayout = `https://api.github.com/repos/${owner}/${repo}/contents/app/layout.jsx`;

    const result = {
      isRouterPages: false,
      isRouterApp: false,
    };

    try {
      const [isPagesRes, isAppLayoutRes] = await Promise.all([
        fetch(urlPagesApp, {
          headers: getGitHubHeaders(),
          next: { revalidate: HOURS_1 },
        }),
        fetch(urlAppLayout, {
          headers: getGitHubHeaders(),
          next: { revalidate: HOURS_1 },
        }),
      ]);

      if (isPagesRes.status === 200) {
        result.isRouterPages = true;
      }

      if (isAppLayoutRes.status === 200) {
        result.isRouterApp = true;
      }
    } catch (error) {
      const message = error instanceof Error ? error.message : String(error);
      console.error(`Error checking _app.jsx existence in ${repoName}: ${message}`);
    }

    return result;
  },
  ['checkAppJsxExistence'],
  { revalidate: HOURS_1 },
);

export const getOrgRepos = cache(async (orgName: string): Promise<GitHubRepo[]> => {
  const res = await fetch(`https://api.github.com/orgs/${encodeURIComponent(orgName)}/repos`, {
    headers: getGitHubHeaders(),
    next: { revalidate: HOURS_1 },
  });

  if (!res.ok) {
    console.error('GitHub API returned an error for org repos.', res.status, res.statusText);
    return [];
  }

  const data: unknown = await res.json();
  return Array.isArray(data) ? (data as GitHubRepo[]) : [];
});
