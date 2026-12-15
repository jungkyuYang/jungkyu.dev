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
export const selectedWork = [
  ...(extension
    ? [
        {
          ...extension,
          title: 'ReproSnap',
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
  ...data.projects.flatMap((project) =>
    project.src
      ? [
          {
            ...project,
            src: project.src,
            title: project.id === 'toy-project3-team1' ? 'REPLAY' : 'KT wiz 웹사이트 리뉴얼',
            category:
              project.id === 'toy-project3-team1'
                ? '팀 프로젝트 · 모바일 커뮤니티'
                : '팀 프로젝트 · 스포츠 웹사이트',
            summary:
              project.id === 'toy-project3-team1'
                ? '게임 영상을 공유하고 댓글과 구독으로 소통하는 모바일 커뮤니티입니다.'
                : '팬이 경기 일정과 실시간 기록을 찾기 쉽도록 구단 웹사이트를 재설계했습니다.',
            pdf: '/pdfs/' + project.id + '.pdf',
          },
        ]
      : [],
  ),
];

export const allWork = [...selectedWork, ...studioWork, ...archive];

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
