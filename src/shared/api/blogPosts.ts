import data from '@/shared/constants/data.json';

export type BlogPost = { title: string; href: string; date: string };
export type Feed = { posts: BlogPost[]; unavailable: boolean };
const sources = {
  velog: {
    feed: 'https://v2.velog.io/rss/' + data.socials.velog.split('@')[1],
    base: data.socials.velog,
  },
  naver: {
    feed: 'https://rss.blog.naver.com/' + data.socials.blog.split('/').pop() + '.xml',
    base: data.socials.blog,
  },
};
const dateFormat = new Intl.DateTimeFormat('sv-SE', { timeZone: 'Asia/Seoul' });
function unwrap(value: string | undefined) {
  return (
    value
      ?.trim()
      .replace(/^<!\[CDATA\[([^]*?)\]\]>$/, '$1')
      .replaceAll('&amp;', '&')
      .replaceAll('&quot;', '"')
      .replaceAll('&#39;', "'")
      .trim() ?? ''
  );
}
export function readFeed(xml: string, source: keyof typeof sources): Feed {
  const base = sources[source].base;
  const items = xml.split('<item>').slice(1);
  const posts: BlogPost[] = [];
  for (const raw of items) {
    const item = raw.split('</item>')[0];
    const title = unwrap(item.match(/<title>([^]*?)<\/title>/)?.[1]);
    const link = unwrap(item.match(/<link>([^]*?)<\/link>/)?.[1]);
    const date = new Date(unwrap(item.match(/<pubDate>([^<]+)<\/pubDate>/)?.[1]));
    if (!title || !link.startsWith(base + '/') || Number.isNaN(date.valueOf())) continue;
    try {
      const url = new URL(link);
      const href = url.origin + url.pathname;
      if (
        !href.startsWith(base + '/') ||
        href === base + '/' ||
        posts.some((post) => post.href === href)
      )
        continue;
      posts.push({ title, href, date: dateFormat.format(date) });
    } catch {
      continue;
    }
    if (posts.length === 6) break;
  }
  return { posts, unavailable: !xml.includes('<channel>') || (items.length > 0 && !posts.length) };
}
export async function loadPosts(source: keyof typeof sources): Promise<Feed> {
  try {
    const response = await fetch(sources[source].feed, {
      next: { revalidate: 3600 },
      signal: AbortSignal.timeout(5500),
    });
    if (response.ok) return readFeed(await response.text(), source);
  } catch {
    /* Each provider keeps its own direct reading link during outages. */
  }
  return { posts: [], unavailable: true };
}
