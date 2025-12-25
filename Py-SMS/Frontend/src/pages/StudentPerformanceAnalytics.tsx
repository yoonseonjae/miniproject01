import React from 'react';
import styles from './StudentPerformanceAnalytics.module.css';

interface StudentPerformanceAnalyticsProps {
  mode?: 'attendance';
}

const attendanceData = [
  { name: '김지윤', rate: 96, status: '양호' },
  { name: '박세영', rate: 92, status: '양호' },
  { name: '최도윤', rate: 75, status: '주의' },
  { name: '이하린', rate: 88, status: '보통' },
];

export const StudentPerformanceAnalytics: React.FC<StudentPerformanceAnalyticsProps> = () => {
  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">출결관리</span>
          <h1>출결 상태 모니터링</h1>
          <p>수업별 출석률과 학생별 결석 상태를 확인합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          출결 리포트
        </button>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>학생 출석률</h2>
          <button type="button">필터</button>
        </div>
        <div className={styles.list}>
          {attendanceData.map((student) => (
            <div key={student.name} className={styles.listItem}>
              <div>
                <strong>{student.name}</strong>
                <span>{student.status}</span>
              </div>
              <div className={styles.metric}>
                <span>{student.rate}%</span>
                <div className={styles.bar}>
                  <span style={{ width: `${student.rate}%` }} />
                </div>
              </div>
              <button type="button">상세</button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
