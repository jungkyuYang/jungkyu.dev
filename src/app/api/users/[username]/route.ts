const GITHUB_USERNAME_RE = /^[a-z0-9](?:[a-z0-9-]{0,37}[a-z0-9])?$/i;

export async function GET(
  _request: Request,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params;
  if (!username || username.includes('--') || !GITHUB_USERNAME_RE.test(username)) {
    return Response.json({ message: 'Invalid GitHub username' }, { status: 400 });
  }
  try {
    const response = await fetch('https://api.github.com/users/' + encodeURIComponent(username), {
      headers: process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {},
      next: { revalidate: 300 },
      signal: AbortSignal.timeout(8000),
    });
    const text = await response.text();
    try {
      const data = JSON.parse(text);
      return Response.json(data, { status: response.status });
    } catch {
      return Response.json({ message: 'Upstream returned non-JSON response' }, { status: 502 });
    }
  } catch (err) {
    const isTimeout =
      err instanceof Error && (err.name === 'TimeoutError' || err.name === 'AbortError');
    return Response.json(
      { message: isTimeout ? 'GitHub API request timed out' : 'GitHub API request failed' },
      { status: isTimeout ? 504 : 502 },
    );
  }
}
