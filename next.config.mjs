/** @type {import('next').NextConfig} */

// 설정을 async 함수로 감싸서 내부에서 await을 안전하게 사용합니다.
const nextConfig = async (phase) => {
  let githubUsername = '';

  try {
    // 1. 필요한 데이터를 여기서 미리 가져옵니다.
    const res = await fetch('https://api.github.com/user', {
      headers: {
        Authorization: `token ${process.env.GH_TOKEN}`,
      },
      signal: AbortSignal.timeout(5000),
    });

    if (res.ok) {
      const data = await res.json();
      githubUsername = data.login;
    }
  } catch (error) {
    console.error('Failed to fetch GitHub user:', error);
  }

  const isProd = process.env.NODE_ENV === 'production';
  const scriptSrc = isProd
    ? "script-src 'self' 'unsafe-inline' https://www.googletagmanager.com https://unpkg.com"
    : "script-src 'self' 'unsafe-inline' 'unsafe-eval' https://www.googletagmanager.com https://unpkg.com";

  const securityHeaders = [
    {
      key: 'Content-Security-Policy',
      value: [
        "default-src 'self'",
        scriptSrc,
        "worker-src 'self' blob: https://unpkg.com",
        "style-src 'self' 'unsafe-inline'",
        "img-src 'self' data: blob: https://avatars.githubusercontent.com https://github.com https://*.github.com https://*.githubusercontent.com https://cdn.simpleicons.org https://www.google-analytics.com https://www.googletagmanager.com https:",
        "font-src 'self' data: https://fonts.gstatic.com",
        "connect-src 'self' https://www.google-analytics.com https://region1.google-analytics.com https://www.googletagmanager.com https://api.github.com https://unpkg.com",
        "frame-ancestors 'none'",
        "base-uri 'self'",
        "form-action 'self'",
      ].join('; '),
    },
    {
      key: 'Strict-Transport-Security',
      value: 'max-age=31536000; includeSubDomains; preload',
    },
    {
      key: 'X-Frame-Options',
      value: 'DENY',
    },
    {
      key: 'X-Content-Type-Options',
      value: 'nosniff',
    },
    {
      key: 'Referrer-Policy',
      value: 'strict-origin-when-cross-origin',
    },
    {
      key: 'Permissions-Policy',
      value: 'camera=(), microphone=(), geolocation=()',
    },
  ];

  // 2. 최종 설정 객체를 반환합니다.
  return {
    pageExtensions: ['js', 'jsx', 'ts', 'tsx', 'md', 'mdx'],
    htmlLimitedBots: /.*/,
    async headers() {
      return [
        {
          source: '/(.*)',
          headers: securityHeaders,
        },
      ];
    },
    experimental: {
      staleTimes: {
        dynamic: 300,
        static: 300,
      },
    },
    env: {
      GITHUB_USERNAME: githubUsername || 'jungkyuYang', // 에러 대비 기본값
    },
    images: {
      dangerouslyAllowSVG: true,
      contentDispositionType: 'attachment',
      remotePatterns: [
        { protocol: 'https', hostname: 'github.com' },
        { protocol: 'https', hostname: '**.github.com' },
        { protocol: 'https', hostname: 'avatars.githubusercontent.com' },
        { protocol: 'https', hostname: '**.githubusercontent.com' },
        {
          protocol: 'https',
          hostname: 'cdn.simpleicons.org',
        },
      ],
    },
    webpack: (config) => {
      config.resolve.alias.canvas = false;
      return config;
    },
  };
};

export default nextConfig;
