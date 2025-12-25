import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common';
import styles from './Courses.module.css';

const classActions = [
  {
    title: '수업등록/편집',
    description: '신규 수업을 개설하고 계획서를 관리합니다.',
    path: '/classes/manage',
  },
  {
    title: '시간표 관리',
    description: '강의실 배정과 시간 충돌을 확인합니다.',
    path: '/classes/schedule',
  },
  {
    title: '과제등록/편집',
    description: '과제 일정과 제출 현황을 확인합니다.',
    path: '/classes/assignments',
  },
];

const classList = [
  { name: '데이터 시각화', room: 'B-201', time: '월/수 10:00' },
  { name: '컴퓨터 구조', room: 'C-305', time: '화/목 13:00' },
  { name: 'AI 프로젝트', room: 'A-102', time: '금 14:00' },
];

export const Courses: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">수업관리</span>
          <h1>수업 운영 허브</h1>
          <p>수업 등록부터 일정, 과제까지 한 번에 관리하세요.</p>
        </div>
        <button type="button" className={styles.primaryButton} onClick={() => navigate('/classes/manage')}>
          수업 등록
        </button>
      </div>

      <div className={styles.actionGrid}>
        {classActions.map((action) => (
          <Card key={action.title} className={styles.actionCard}>
            <div>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
            </div>
            <button type="button" onClick={() => navigate(action.path)}>
              바로가기
            </button>
          </Card>
        ))}
      </div>

      <Card className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>오늘 진행 수업</h2>
          <button type="button">전체 일정</button>
        </div>
        <div className={styles.classList}>
          {classList.map((course) => (
            <div key={course.name} className={styles.classItem}>
              <div>
                <strong>{course.name}</strong>
                <span>
                  {course.room} · {course.time}
                </span>
              </div>
              <button type="button">출석 체크</button>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
