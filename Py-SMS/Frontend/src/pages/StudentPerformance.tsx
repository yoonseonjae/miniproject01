import React from 'react';
import styles from './Analytics.module.css';

const studentGrades = [
  { name: '김지윤', major: '컴퓨터공학', average: 92, statusKey: 'excellent', statusLabel: '우수' },
  { name: '박세영', major: '정보보호', average: 84, statusKey: 'steady', statusLabel: '안정' },
  { name: '최도윤', major: '소프트웨어', average: 78, statusKey: 'warning', statusLabel: '주의' },
  { name: '이하린', major: '데이터사이언스', average: 95, statusKey: 'excellent', statusLabel: '우수' },
  { name: '정하늘', major: 'AI융합', average: 81, statusKey: 'steady', statusLabel: '안정' },
];

export const StudentPerformance: React.FC = () => {
  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">학생 별 성적</span>
          <h1>학생 성적 리포트</h1>
          <p>학생 단위로 평균 성적과 상태를 확인합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          필터 적용
        </button>
      </div>

      <div className={styles.tablePanel}>
        <div className={styles.tableHeader}>
          <span>학생 목록</span>
          <input placeholder="학생 이름 검색" />
        </div>
        <div className={styles.table}>
          {studentGrades.map((student) => (
            <div key={student.name} className={styles.row}>
              <div>
                <strong>{student.name}</strong>
                <span>{student.major}</span>
              </div>
              <div className={styles.metric}>
                <span>{student.average}점</span>
                <div className={styles.bar}>
                  <span style={{ width: `${student.average}%` }} />
                </div>
              </div>
              <span className={`${styles.status} ${styles[student.statusKey]}`}>
                {student.statusLabel}
              </span>
              <button type="button">상세보기</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
