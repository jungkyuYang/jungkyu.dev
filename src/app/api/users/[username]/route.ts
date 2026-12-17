export async function GET(
  _request: Request,
  { params }: { params: Promise<{ username: string }> },
) {
  const { username } = await params;
  const response = await fetch('https://api.github.com/users/' + encodeURIComponent(username), {
    headers: process.env.GH_TOKEN ? { Authorization: `Bearer ${process.env.GH_TOKEN}` } : {},
  });
  const data = await response.json();
  return Response.json(data, { status: response.status });
}
