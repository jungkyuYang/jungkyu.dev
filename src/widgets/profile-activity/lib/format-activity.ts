import type { GitHubEvent } from '@/shared/api/data';

type ActivitySummaryKey =
  | 'commits'
  | 'reviews'
  | 'commentsCreated'
  | 'commentsEdited'
  | 'prsOpened'
  | 'prsMerged'
  | 'tags'
  | 'branches';

type ActivitySummary = Partial<Record<ActivitySummaryKey, number>>;

const isMergedPullRequest = (pullRequest: unknown): boolean =>
  typeof pullRequest === 'object' &&
  pullRequest !== null &&
  'merged' in pullRequest &&
  Boolean((pullRequest as { merged?: unknown }).merged);

export const formatActivitySummary = (recentUserActivity?: GitHubEvent[] | null): string | null => {
  if (!recentUserActivity || recentUserActivity.length === 0) return null;

  const activitySummary = recentUserActivity.reduce<ActivitySummary>((acc, activity) => {
    const payload = activity.payload;
    if (activity.type === 'PushEvent') {
      const size = typeof payload?.size === 'number' ? payload.size : 0;
      acc.commits = (acc.commits || 0) + size;
    } else if (activity.type === 'PullRequestReviewEvent') {
      acc.reviews = (acc.reviews || 0) + 1;
    } else if (activity.type === 'IssueCommentEvent') {
      if (payload?.action === 'created') {
        acc.commentsCreated = (acc.commentsCreated || 0) + 1;
      } else if (payload?.action === 'edited') {
        acc.commentsEdited = (acc.commentsEdited || 0) + 1;
      }
    } else if (activity.type === 'PullRequestEvent') {
      if (payload?.action === 'opened') {
        acc.prsOpened = (acc.prsOpened || 0) + 1;
      } else if (payload?.action === 'closed' && isMergedPullRequest(payload.pull_request)) {
        acc.prsMerged = (acc.prsMerged || 0) + 1;
      }
    } else if (activity.type === 'CreateEvent') {
      if (payload?.ref_type === 'tag') {
        acc.tags = (acc.tags || 0) + 1;
      } else {
        acc.branches = (acc.branches || 0) + 1;
      }
    }

    return acc;
  }, {});

  const activitySummaryString = (Object.keys(activitySummary) as ActivitySummaryKey[])
    .map((key) => {
      const value = activitySummary[key];
      if (key === 'commits' && value) {
        return `pushed ${value} commit${value === 1 ? '' : 's'}`;
      } else if (key === 'reviews' && value) {
        return `reviewed ${value} PR${value === 1 ? '' : 's'}`;
      } else if (key === 'prsOpened' && value) {
        return `opened ${value} PR${value === 1 ? '' : 's'}`;
      } else if (key === 'prsMerged' && value) {
        return `merged ${value} PR${value === 1 ? '' : 's'}`;
      } else if (key === 'commentsCreated' && value) {
        return `made ${value} comment${value === 1 ? '' : 's'}`;
      } else if (key === 'branches' && value) {
        return `created ${value} branch${value === 1 ? '' : 'es'}`;
      } else if (key === 'tags' && value) {
        return `created ${value} tag${value === 1 ? '' : 's'}`;
      }
      return null;
    })
    .filter(Boolean)
    .join(', ');

  return activitySummaryString;
};
