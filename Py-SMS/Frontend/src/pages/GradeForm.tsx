import React, { useState } from 'react';
import styles from './Form.module.css';

const roster = [
  { name: '김지윤', id: '20241234', score: 92 },
  { name: '박세영', id: '20241235', score: 88 },
  { name: '최도윤', id: '20241236', score: 77 },
  { name: '이하린', id: '20241237', score: 95 },
  { name: '정하늘', id: '20241238', score: 81 },
];

export const GradeForm: React.FC = () => {
  const [course, setCourse] = useState('데이터 시각화');
  const [exam, setExam] = useState('중간고사');
  const [date, setDate] = useState('2025-12-30');

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.pageHeader}>
        <div>
          <span className="badge">성적등록/편집</span>
          <h1>성적 입력 센터</h1>
          <p>강의별 성적을 입력하고 제출 상태를 관리합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          저장
        </button>
      </div>

      <div className={styles.formGrid}>
        <div className={styles.formPanel}>
          <label>
            과목명
            <input value={course} onChange={(event) => setCourse(event.target.value)} />
          </label>
          <label>
            평가 항목
            <input value={exam} onChange={(event) => setExam(event.target.value)} />
          </label>
          <label>
            평가일
            <input type="date" value={date} onChange={(event) => setDate(event.target.value)} />
          </label>
          <label>
            비고
            <textarea placeholder="결시/대체시험 메모를 입력하세요." rows={4} />
          </label>
        </div>

        <div className={styles.formPanel}>
          <div className={styles.panelHeader}>
            <h2>수강생 목록</h2>
            <button type="button">성적 업로드</button>
          </div>
          <div className={styles.rosterList}>
            {roster.map((student) => (
              <div key={student.id} className={styles.rosterItem}>
                <input type="checkbox" defaultChecked />
                <div>
                  <strong>{student.name}</strong>
                  <span>{student.id}</span>
                </div>
                <input type="number" defaultValue={student.score} />
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
