import s from './portfolio-showcase.module.css';

// YouTube Studio, one fixed first-24-hour window per video, in publication order.
const views = [342, 1193, 162, 371, 96, 1276, 1198, 295, 319, 1290, 225, 495, 1200, 1100, 138, 541];
const total = views.reduce((sum, count) => sum + count, 0);
const threshold = 1000;
const reached = views.filter((count) => count >= threshold).length;
const ceiling = Math.ceil((Math.max(...views, threshold) * 1.1) / 100) * 100;
export function FirstDayChart() {
  return (
    <figure className={s.chart}>
      <figcaption>쇼츠 {views.length}편의 첫 24시간 조회수 합계</figcaption>
      <strong>
        {total.toLocaleString('ko-KR')}
        <span>회</span>
      </strong>
      <div className={s.bars} aria-hidden="true">
        <span style={{ bottom: (100 * threshold) / ceiling + '%' }}>1,000</span>
        {views.map((count, i) => (
          <i
            key={i}
            data-hit={count >= threshold}
            style={{ height: (100 * count) / ceiling + '%' }}
          />
        ))}
      </div>
      <p>
        공개 순서대로 표시 · <b>{reached}편이 1,000회 이상</b>
      </p>
      <small>YouTube Studio · 2026.10.27 – 11.25 공개분</small>
    </figure>
  );
}
