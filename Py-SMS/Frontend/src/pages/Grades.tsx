import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common';
import styles from './Grades.module.css';

const gradeActions = [
  {
    title: '성적등록/편집',
    description: '학기별 성적 입력과 수정, 제출 상태를 확인합니다.',
    path: '/grades/entry',
  },
  {
    title: '수업 별 성적',
    description: '강의별 평균, 분포, 결석 연계 데이터를 확인합니다.',
    path: '/grades/by-class',
  },
  {
    title: '학생 별 성적',
    description: '학생 중심으로 성취도와 누적 기록을 관리합니다.',
    path: '/grades/by-student',
  },
];

const recentUpdates = [
  { title: '알고리즘', detail: '중간고사 성적 입력 완료', time: '10:24' },
  { title: '데이터베이스', detail: '성적 수정 요청 3건', time: '09:10' },
  { title: '네트워크', detail: '결시 학생 목록 업데이트', time: '08:45' },
];

export const Grades: React.FC = () => {
  const navigate = useNavigate();

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">성적관리</span>
          <h1>성적 관리 센터</h1>
          <p>수업/학생 단위 성적 현황을 빠르게 확인하고 조치하세요.</p>
        </div>
        <div className={styles.summary}>
          <div>
            <strong>평균 성적</strong>
            <span>86.4점</span>
          </div>
          <div>
            <strong>입력 완료</strong>
            <span>32/48 강의</span>
          </div>
        </div>
      </div>

      <div className={styles.actionGrid}>
        {gradeActions.map((action) => (
          <Card key={action.title} className={styles.actionCard}>
            <div>
              <h3>{action.title}</h3>
              <p>{action.description}</p>
            </div>
            <button type="button" onClick={() => navigate(action.path)}>
              이동하기
            </button>
          </Card>
        ))}
      </div>

      <Card className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>최근 업데이트</h2>
          <button type="button">전체 보기</button>
        </div>
        <div className={styles.updateList}>
          {recentUpdates.map((item) => (
            <div key={item.title} className={styles.updateItem}>
              <div>
                <strong>{item.title}</strong>
                <span>{item.detail}</span>
              </div>
              <span className={styles.time}>{item.time}</span>
            </div>
          ))}
        </div>
      </Card>
    </div>
  );
};
