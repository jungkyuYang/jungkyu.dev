import data from './data.json';
import studio from './studio.json';

export const studioWork = studio;
export const careerSpotlight = studio.filter(
  (p) => p.id === 'konda-kiosk' || p.id === 'challenz-on',
);
if (careerSpotlight.length !== 2) throw new Error('실무 대표 프로젝트 누락');
const spotlightIds = new Set(careerSpotlight.map((p) => p.id));
const grouped = studio.filter((p) => !spotlightIds.has(p.id));
export const groups = [...new Set(grouped.map((p) => p.group))].map((group) => {
  const items = grouped.filter((p) => p.group === group);
  return { group, items, anchor: 'group-' + items[0].id };
});
export const archive = data.projects.filter((p) => !p.src);
const extension = data.personal.find((project) => project.id === 'reprosnap');
const teamInfo = {
  'toy-project3-team1': {
    title: 'REPLAY',
    category: '팀 프로젝트 · 모바일 커뮤니티',
    role: 'UI/UX 기획 · 풀스택 개발',
    summary: '게임 영상을 공유하고 플레이리스트를 만드는 모바일 커뮤니티입니다.',
    headline: '데브캠프 사용성 평가 3위 · LCP 2.04s · INP 96ms',
    problem:
      '새 플레이리스트를 만들 때도 기존 목록을 조회했고, 화면마다 저장 결과를 알리는 방식이 달랐습니다.',
    contribution:
      '등록과 수정의 조회 조건을 분리해 새 목록을 만들 때 불필요한 요청을 없앴습니다. TanStack Query의 MutationCache로 알림을 통합하고 Supabase/PostgreSQL 풀스택 흐름을 구현했습니다.',
    result:
      '팀 프로젝트로 데브캠프 사용성 평가에서 3위를 기록했습니다. 당시 메인 화면에서 측정한 LCP는 2.04초, 플레이리스트 등록 화면의 INP는 96ms였습니다.',
  },
  '4yclinghomerun-client': {
    title: 'KT wiz 웹사이트 리뉴얼',
    category: '팀 프로젝트 · 스포츠 웹사이트',
    role: 'UI/UX 기획 · 프론트엔드 개발',
    summary: '야구 팬이 경기 일정과 선수별 기록을 찾아볼 수 있도록 구단 웹사이트를 재설계했습니다.',
    headline: '기업 연계 프로젝트 우수상(2위) · Lighthouse 17점 향상',
    problem:
      '회원 인증부터 선수 검색과 상세 기록 조회까지 한 흐름으로 연결하고, 팀 저장소의 배포 기간이 끝나도 결과물을 확인할 수 있어야 했습니다.',
    contribution:
      'Google·Kakao 로그인을 연동하고 React Hook Form과 Zod로 입력값을 검증했습니다. 선수 목록과 검색·상세 화면을 구현하고 GitHub Actions로 배포 파이프라인을 연결했습니다.',
    result:
      '팀은 기업 연계 프로젝트에서 우수상(2위)을 받았습니다. 화면 개선 전후를 비교한 Lighthouse 성능 점수는 17점 올랐습니다.',
  },
};
export const selectedWork = [
  ...(extension
    ? [
        {
          ...extension,
          title: 'ReproSnap',
          role: 'Chrome 확장 프로그램 단독 개발·출시',
          headline: 'Chrome 웹 스토어 v0.3.7 공식 출시 · 90/90 자동 테스트 통과',
          problem:
            'QA·운영 중 버그가 발생하면 콘솔 에러·네트워크 응답·클릭 단계를 수동으로 모아 AI 코딩 에이전트나 팀에 전달하는 재현 비용이 컸고, 민감 정보 유출 우려로 클라우드 녹화 툴을 쓰기 어려웠습니다.',
          contribution:
            'activeTab 최소 권한 Chrome MV3 구조로 클릭·콘솔·네트워크 실패를 2.5초 인과 체인으로 묶고, 브라우저 로컬에서 토큰·쿠키·DB/Redis URL 크리덴셜·RFC1918 사설 IP를 마스킹한 뒤 Markdown 보고서·Safe cURL·.http·Safe fetch()·Playwright(.spec.ts)로 내보내도록 설계했습니다. 웹 샌드박스(Before→After 감사 Diff·HAR 필터)와 로컬 MCP 서버도 함께 구현했습니다.',
          result:
            'Chrome 웹 스토어에 v0.3.0 출시 후 2026년 12월 28일 v0.3.7(로컬 HAR·cURL·Playwright 변환)을 공식 업데이트했고, 12월 31일 웹 샌드박스·MCP를 DB/Redis/RFC1918 마스킹·Safe fetch()·감사 Diff·HAR 필터까지 확장했습니다. 51KB 무의존성 구조로 로컬 자동 테스트 90/90 PASS 및 모바일 Lighthouse 99/100/100/100을 유지하고 있습니다.',
          category: '단독 출시 · Chrome 확장 프로그램',
          summary:
            '브라우저에서 오류가 나기 전의 클릭과 네트워크 기록을 로컬 마스킹 후 버그 보고서·cURL·Playwright 테스트 코드로 내보냅니다.',
          src: '/images/reprosnap.png',
          alt: 'ReproSnap에서 오류 보고서 또는 Playwright 테스트를 복사하는 화면',
          period: extension.customCreatedAt,
          deployUrl: extension.liveUrl,
          pdf: null,
        },
      ]
    : []),
  ...data.projects.flatMap((project) => {
    if (!project.src) return [];
    const info = Object.entries(teamInfo).find(([id]) => id === project.id)?.[1];
    if (!info) throw new Error('팀 프로젝트 소개 누락 · ' + project.id);
    return [{ ...project, ...info, src: project.src, pdf: '/pdfs/' + project.id + '.pdf' }];
  }),
];
export const allWork = [
  ...careerSpotlight,
  ...selectedWork,
  ...groups.flatMap((group) => group.items),
  ...archive,
];

const ids = new Set(allWork.map((item) => item.id));
if (
  ids.size !== allWork.length ||
  [...data.personal, ...data.projects].some((item) => !ids.has(item.id)) ||
  studioWork.some(
    (item) =>
      !/^[a-z0-9-]+$/.test(item.id) ||
      item.steps.length !== 3 ||
      [
        item.title,
        item.group,
        item.summary,
        item.problem,
        item.solution,
        item.status,
        ...item.steps,
      ].some((value) => !value?.trim()) ||
      (item.url && new URL(item.url).protocol !== 'https:'),
  )
) {
  throw new Error('프로젝트 ID 중복, 누락 또는 잘못된 소개 자료를 확인하세요.');
}
