import React from 'react';
import styles from './GradeDistribution.module.css';

interface GradeDistributionProps {
  mode?: 'studentGrades';
}

const gradeSummary = [
  { label: 'A', count: 24 },
  { label: 'B', count: 32 },
  { label: 'C', count: 12 },
  { label: 'D', count: 4 },
];

const studentDetail = [
  { name: '김지윤', course: '데이터 시각화', grade: 'A' },
  { name: '박세영', course: '컴퓨터 구조', grade: 'B' },
  { name: '최도윤', course: '운영체제', grade: 'C' },
  { name: '이하린', course: 'AI 프로젝트', grade: 'A' },
];

export const GradeDistribution: React.FC<GradeDistributionProps> = () => {
  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">학생 성적</span>
          <h1>학생 성적 분포</h1>
          <p>학생별 성적 등급 분포를 확인합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          보고서 출력
        </button>
      </div>

      <div className={styles.grid}>
        <div className={styles.panel}>
          <h2>등급 분포</h2>
          <div className={styles.distribution}>
            {gradeSummary.map((item) => (
              <div key={item.label} className={styles.distributionItem}>
                <strong>{item.label}</strong>
                <div className={styles.bar}>
                  <span style={{ width: `${item.count * 2.5}%` }} />
                </div>
                <span className={styles.count}>{item.count}명</span>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.panel}>
          <h2>학생별 최근 성적</h2>
          <div className={styles.detailList}>
            {studentDetail.map((item) => (
              <div key={item.name} className={styles.detailItem}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.course}</span>
                </div>
                <span className={styles.grade}>{item.grade}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
