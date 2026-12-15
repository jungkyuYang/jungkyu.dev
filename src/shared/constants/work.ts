import data from './data.json';
import studio from './studio.json';

export const studioWork = studio;
export const spotlight = studio.find((p) => p.id === 'shorts-studio');
if (!spotlight) throw new Error('대표 자동화 프로젝트 누락');
const grouped = studio.filter((p) => p !== spotlight);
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
    headline: '데브캠프 사용성 평가 3위',
    problem:
      '새 플레이리스트를 만들 때도 기존 목록을 조회했고, 화면마다 저장 결과를 알리는 방식이 달랐습니다.',
    contribution:
      '등록과 수정의 조회 조건을 분리해 새 목록을 만들 때 불필요한 요청을 없앴습니다. TanStack Query의 MutationCache로 알림을 통합하고 각 요청에서 표시 여부와 문구를 정하도록 했습니다.',
    result:
      '팀 프로젝트로 데브캠프 사용성 평가에서 3위를 기록했습니다. 당시 메인 화면에서 측정한 LCP는 2.04초, 플레이리스트 등록 화면의 INP는 96ms였습니다.',
  },
  '4yclinghomerun-client': {
    title: 'KT wiz 웹사이트 리뉴얼',
    category: '팀 프로젝트 · 스포츠 웹사이트',
    role: 'UI/UX 기획 · 프론트엔드 개발',
    summary: '야구 팬이 경기 일정과 선수별 기록을 찾아볼 수 있도록 구단 웹사이트를 재설계했습니다.',
    headline: '기업 연계 프로젝트 우수상 · Lighthouse 17점 향상',
    problem:
      '회원 인증부터 선수 검색과 상세 기록 조회까지 한 흐름으로 연결하고, 팀 저장소의 배포 기간이 끝나도 결과물을 확인할 수 있어야 했습니다.',
    contribution:
      'Google·Kakao 로그인을 연동하고 React Hook Form과 Zod로 입력값을 검증했습니다. 선수 목록과 검색·상세 화면을 구현하고 GitHub Actions로 개인 저장소와 배포 환경을 연결했습니다.',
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
          headline: 'Chrome 웹 스토어 단독 출시',
          problem:
            '오류 화면만 보고는 직전에 어떤 버튼을 눌렀고 어떤 요청이 실패했는지 알기 어려웠습니다.',
          contribution:
            '현재 탭에서 클릭과 콘솔·네트워크 오류를 시간순으로 기록했습니다. 민감한 값은 브라우저에서 가린 뒤 재현 순서를 Playwright 코드로 내보내도록 했습니다.',
          result:
            'Chrome 웹 스토어에 v0.3.0으로 처음 출시했습니다. 2026년 12월 15일 스토어에 표시된 버전은 v0.3.5입니다. 같은 버전의 소스 코드로 로컬 테스트 33건을 실행해 모두 통과했습니다.',
          category: '개인 개발 · Chrome 확장 프로그램',
          summary:
            '브라우저에서 오류가 나기 전의 클릭과 네트워크 기록을 모아 버그 보고서와 Playwright 테스트 코드로 내보냅니다.',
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
  selectedWork[0],
  spotlight,
  ...selectedWork.slice(1),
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
