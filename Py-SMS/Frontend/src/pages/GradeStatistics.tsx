import React from 'react';
import styles from './Statistics.module.css';

const classGrades = [
  { name: '데이터 구조', average: 89, pass: 94 },
  { name: '운영체제', average: 82, pass: 88 },
  { name: '컴퓨터 네트워크', average: 86, pass: 90 },
  { name: 'AI 캡스톤', average: 91, pass: 96 },
];

export const GradeStatistics: React.FC = () => {
  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">수업 별 성적</span>
          <h1>강의별 성적 현황</h1>
          <p>강의 평균과 통과율을 한 화면에서 점검합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          리포트 다운로드
        </button>
      </div>

      <div className={styles.statList}>
        {classGrades.map((item) => (
          <div key={item.name} className={styles.statRow}>
            <div className={styles.statInfo}>
              <strong>{item.name}</strong>
              <span>평균 {item.average}점</span>
            </div>
            <div className={styles.statBars}>
              <div>
                <span>평균</span>
                <div className={styles.bar}>
                  <span style={{ width: `${item.average}%` }} />
                </div>
              </div>
              <div>
                <span>통과율</span>
                <div className={styles.barAlt}>
                  <span style={{ width: `${item.pass}%` }} />
                </div>
              </div>
            </div>
            <button type="button">상세보기</button>
          </div>
        ))}
      </div>
    </div>
  );
};
