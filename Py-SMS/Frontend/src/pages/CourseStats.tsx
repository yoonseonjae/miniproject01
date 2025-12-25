import React from 'react';
import styles from './CourseStats.module.css';

interface CourseStatsProps {
  mode?: 'assignments' | 'profile' | 'help';
}

const assignmentList = [
  { title: '중간 프로젝트', due: '12/30', status: '진행중' },
  { title: '주차별 리포트', due: '12/27', status: '검토중' },
  { title: '최종 발표', due: '01/10', status: '예정' },
];

const profileTasks = [
  { label: '프로필 사진 변경', action: '업로드' },
  { label: '연락처 업데이트', action: '편집' },
  { label: '알림 설정', action: '설정' },
];

const helpList = [
  { title: '성적 입력 가이드', desc: '성적 등록 흐름과 체크리스트' },
  { title: '출결 관리 방법', desc: '출석률 체크와 이슈 처리' },
  { title: '알림 발송 규칙', desc: '메시지/알림 템플릿 확인' },
];

export const CourseStats: React.FC<CourseStatsProps> = ({ mode = 'assignments' }) => {
  const isProfile = mode === 'profile';
  const isHelp = mode === 'help';

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">
            {isProfile ? '프로필 설정' : isHelp ? 'Help' : '과제등록/편집'}
          </span>
          <h1>
            {isProfile ? '프로필 상세정보' : isHelp ? '도움말 센터' : '과제 관리'}
          </h1>
          <p>
            {isProfile
              ? '개인 정보와 알림 설정을 관리합니다.'
              : isHelp
              ? '자주 묻는 질문과 가이드를 확인하세요.'
              : '과제 등록, 제출 현황, 평가 상태를 확인합니다.'}
          </p>
        </div>
        <button type="button" className={styles.primaryButton}>
          {isProfile ? '설정 저장' : isHelp ? '지원 요청' : '과제 등록'}
        </button>
      </div>

      <div className={styles.panel}>
        {isProfile && (
          <div className={styles.profileGrid}>
            <div className={styles.profileCard}>
              <h2>기본 정보</h2>
              <div className={styles.profileRow}>
                <span>이름</span>
                <strong>관리자</strong>
              </div>
              <div className={styles.profileRow}>
                <span>권한</span>
                <strong>총괄 관리자</strong>
              </div>
              <div className={styles.profileRow}>
                <span>이메일</span>
                <strong>admin@myproject.ac.kr</strong>
              </div>
            </div>
            <div className={styles.profileCard}>
              <h2>바로가기</h2>
              {profileTasks.map((task) => (
                <div key={task.label} className={styles.profileAction}>
                  <span>{task.label}</span>
                  <button type="button">{task.action}</button>
                </div>
              ))}
            </div>
          </div>
        )}

        {isHelp && (
          <div className={styles.helpList}>
            {helpList.map((item) => (
              <div key={item.title} className={styles.helpItem}>
                <div>
                  <strong>{item.title}</strong>
                  <span>{item.desc}</span>
                </div>
                <button type="button">열기</button>
              </div>
            ))}
          </div>
        )}

        {!isProfile && !isHelp && (
          <div className={styles.assignmentList}>
            {assignmentList.map((assignment) => (
              <div key={assignment.title} className={styles.assignmentItem}>
                <div>
                  <strong>{assignment.title}</strong>
                  <span>마감 {assignment.due}</span>
                </div>
                <span className={styles.status}>{assignment.status}</span>
                <button type="button">편집</button>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
};
