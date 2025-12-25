import React from 'react';
import { useNavigate } from 'react-router-dom';
import { Card } from '../components/common';
import styles from './Students.module.css';

interface StudentsProps {
  mode?: 'overview' | 'assignments' | 'counsel';
}

const overviewActions = [
  { title: '기본정보', desc: '학생 기본 프로필과 연락처', path: '/students/info' },
  { title: '출결관리', desc: '학생별 출석률과 결석 기록', path: '/students/attendance' },
  { title: '성적', desc: '학생별 성적 요약과 리포트', path: '/students/grades' },
  { title: '과제', desc: '학생 과제 제출 현황', path: '/students/assignments' },
  { title: '상담', desc: '상담 일정 및 기록 관리', path: '/students/counsel' },
];

const studentList = [
  { name: '김지윤', major: '컴퓨터공학', status: '재학' },
  { name: '박세영', major: '정보보호', status: '재학' },
  { name: '최도윤', major: '소프트웨어', status: '휴학' },
];

const assignmentList = [
  { name: '김지윤', task: '중간 프로젝트', status: '제출 완료' },
  { name: '박세영', task: '주차 리포트', status: '검토중' },
  { name: '최도윤', task: '최종 발표', status: '미제출' },
];

const counselList = [
  { name: '김지윤', topic: '진로 상담', time: '12/27 14:00' },
  { name: '박세영', topic: '학업 상담', time: '12/28 10:30' },
  { name: '최도윤', topic: '출결 이슈', time: '12/29 15:20' },
];

export const Students: React.FC<StudentsProps> = ({ mode = 'overview' }) => {
  const navigate = useNavigate();

  if (mode === 'assignments') {
    return (
      <div className={`page-wrap ${styles.page}`}>
        <div className={styles.header}>
          <div>
            <span className="badge">학생 과제</span>
            <h1>학생 과제 제출 현황</h1>
            <p>제출 상태와 평가 진행을 관리합니다.</p>
          </div>
          <button type="button" className={styles.primaryButton}>
            과제 알림
          </button>
        </div>
        <div className={styles.panel}>
          {assignmentList.map((item) => (
            <div key={item.name} className={styles.panelRow}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.task}</span>
              </div>
              <span className={styles.status}>{item.status}</span>
              <button type="button">관리</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  if (mode === 'counsel') {
    return (
      <div className={`page-wrap ${styles.page}`}>
        <div className={styles.header}>
          <div>
            <span className="badge">상담</span>
            <h1>학생 상담 일정</h1>
            <p>상담 계획과 기록을 관리합니다.</p>
          </div>
          <button type="button" className={styles.primaryButton}>
            상담 등록
          </button>
        </div>
        <div className={styles.panel}>
          {counselList.map((item) => (
            <div key={item.name} className={styles.panelRow}>
              <div>
                <strong>{item.name}</strong>
                <span>{item.topic}</span>
              </div>
              <span className={styles.time}>{item.time}</span>
              <button type="button">상세</button>
            </div>
          ))}
        </div>
      </div>
    );
  }

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">학생관리</span>
          <h1>학생 관리 센터</h1>
          <p>학생 데이터, 출결, 성적을 통합으로 관리합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          신규 학생 등록
        </button>
      </div>

      <div className={styles.actionGrid}>
        {overviewActions.map((action) => (
          <Card key={action.title} className={styles.actionCard}>
            <div>
              <h3>{action.title}</h3>
              <p>{action.desc}</p>
            </div>
            <button type="button" onClick={() => navigate(action.path)}>
              이동
            </button>
          </Card>
        ))}
      </div>

      <div className={styles.panel}>
        <h2>학생 리스트</h2>
        {studentList.map((student) => (
          <div key={student.name} className={styles.panelRow}>
            <div>
              <strong>{student.name}</strong>
              <span>{student.major}</span>
            </div>
            <span className={styles.status}>{student.status}</span>
            <button type="button">프로필</button>
          </div>
        ))}
      </div>
    </div>
  );
};
