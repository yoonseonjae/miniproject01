import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { Card, Icon } from '../components/common';
import styles from './Dashboard.module.css';

const quickActions = [
  { label: '성적 입력', path: '/grades/entry', icon: 'grades' as const },
  { label: '수업 등록', path: '/classes/manage', icon: 'classes' as const },
  { label: '학생 상담', path: '/students/counsel', icon: 'messages' as const },
  { label: '공지 발송', path: '/messages', icon: 'megaphone' as const },
  { label: '출결 체크', path: '/students/attendance', icon: 'check' as const },
];

const courseOpenList = [
  { name: '데이터 시각화', instructor: '이현수' },
  { name: '컴퓨터 구조', instructor: '박민지' },
  { name: 'AI 프로젝트', instructor: '정윤호' },
];

const liveAttendance = [
  { name: '알고리즘', rate: 92 },
  { name: '웹프론트', rate: 88 },
  { name: '데이터베이스', rate: 95 },
];

const approvalSeed = [
  { name: '김철수', major: '정보통신학과' },
  { name: '이영희', major: '컴퓨터공학과' },
  { name: '박민수', major: '인공지능학과' },
];

export const Dashboard: React.FC = () => {
  const navigate = useNavigate();
  const [approvals, setApprovals] = useState(approvalSeed);

  const handleApproval = (name: string) => {
    setApprovals((prev) => prev.filter((item) => item.name !== name));
  };

  return (
    <div className={`page-wrap ${styles.dashboard}`}>
      <div className={styles.hero}>
        <div className={styles.heroText}>
          <span className="badge">관리자 대시보드</span>
          <h1>오늘 운영 요약</h1>
          <p>실시간 현황과 업무를 한 번에 확인하세요.</p>
        </div>
        <div className={styles.heroPanel}>
          <div>
            <p className={styles.heroLabel}>오늘 할 일</p>
            <ul className={styles.todoList}>
              <li>오전 10시 성적 입력 마감</li>
              <li>신규 강의 승인</li>
              <li>상담 일정 확인</li>
            </ul>
          </div>
          <div className={styles.heroDate}>
            <span>오늘 날짜</span>
            <strong>{new Date().toLocaleDateString('en-GB')}</strong>
          </div>
        </div>
      </div>

      <div className={`card-grid ${styles.statGrid}`}>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>
            <Icon name="students" />
          </div>
          <span className={styles.statLabel}>전체 재학생</span>
          <strong className={styles.statValue}>1,284</strong>
          <span className={styles.statMeta}>전일 대비 +12</span>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>
            <Icon name="classes" />
          </div>
          <span className={styles.statLabel}>개설된 강의</span>
          <strong className={styles.statValue}>48</strong>
          <span className={styles.statMeta}>이번 학기 활성</span>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>
            <Icon name="check" />
          </div>
          <span className={styles.statLabel}>실시간 출석률</span>
          <strong className={styles.statValue}>91%</strong>
          <span className={styles.statMeta}>현재 진행 강좌 기준</span>
        </Card>
        <Card className={styles.statCard}>
          <div className={styles.statIcon}>
            <Icon name="dashboard" />
          </div>
          <span className={styles.statLabel}>서버 상태</span>
          <strong className={styles.statValue}>정상</strong>
          <span className={styles.statMeta}>Uptime 99.9%</span>
        </Card>
      </div>

      <div className={styles.splitGrid}>
        <div className={styles.panel}>
          <h2>개설된 강의</h2>
          <div className={styles.stackList}>
            {courseOpenList.map((course) => (
              <div key={course.name} className={styles.stackItem}>
                <div>
                  <strong>{course.name}</strong>
                  <span>담당 {course.instructor}</span>
                </div>
                <button type="button" onClick={() => navigate('/classes')}>
                  상세보기
                </button>
              </div>
            ))}
          </div>
        </div>
        <div className={styles.panel}>
          <h2>실시간 출석률</h2>
          <div className={styles.stackList}>
            {liveAttendance.map((item) => (
              <div key={item.name} className={styles.stackItem}>
                <div>
                  <strong>{item.name}</strong>
                  <span>현재 출석</span>
                </div>
                <div className={styles.rate}>
                  <span>{item.rate}%</span>
                  <div className={styles.rateBar}>
                    <span style={{ width: `${item.rate}%` }} />
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className={styles.bottomGrid}>
        <div className={styles.panel}>
          <h2>가입 승인 대기 목록</h2>
          <div className={styles.approvalList}>
            {approvals.map((item) => (
              <div key={item.name} className={styles.approvalItem}>
                <div>
                  <strong>{item.name}</strong>
                  <span>{item.major}</span>
                </div>
                <div className={styles.approvalActions}>
                  <button type="button" onClick={() => handleApproval(item.name)}>
                    승인
                  </button>
                  <button
                    type="button"
                    className={styles.reject}
                    onClick={() => handleApproval(item.name)}
                  >
                    반려
                  </button>
                </div>
              </div>
            ))}
            {!approvals.length && (
              <div className={styles.emptyState}>대기 중인 신청이 없습니다.</div>
            )}
          </div>
        </div>
        <div className={styles.panel}>
          <h2>빠른 실행</h2>
          <div className={styles.quickActions}>
            {quickActions.map((action) => (
              <button key={action.label} type="button" onClick={() => navigate(action.path)}>
                <Icon name={action.icon} />
                <span>{action.label}</span>
              </button>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
