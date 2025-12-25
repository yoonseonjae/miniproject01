import React from 'react';
import styles from './Enrollments.module.css';

interface EnrollmentsProps {
  mode?: 'schedule' | 'messages';
}

const scheduleList = [
  { time: '09:00 - 11:00', course: '데이터 시각화', room: 'B-201' },
  { time: '11:00 - 13:00', course: '컴퓨터 구조', room: 'C-305' },
  { time: '14:00 - 16:00', course: 'AI 프로젝트', room: 'A-102' },
];

const messages = [
  { title: '과제 제출 마감 안내', sender: '학사팀', time: '09:12' },
  { title: '수업 시간 변경 요청', sender: '이현수 교수', time: '08:50' },
  { title: '신규 학생 등록 승인', sender: '행정팀', time: '08:10' },
];

export const Enrollments: React.FC<EnrollmentsProps> = ({ mode = 'schedule' }) => {
  const isMessages = mode === 'messages';

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.header}>
        <div>
          <span className="badge">{isMessages ? '메시지/알림' : '시간표 관리'}</span>
          <h1>{isMessages ? '메시지 센터' : '시간표 및 일정'}</h1>
          <p>
            {isMessages
              ? '중요 알림과 메시지를 확인하고 바로 처리하세요.'
              : '강의실 배정과 시간표 충돌을 체크합니다.'}
          </p>
        </div>
        <button type="button" className={styles.primaryButton}>
          {isMessages ? '알림 설정' : '시간표 편집'}
        </button>
      </div>

      <div className={styles.panel}>
        <div className={styles.panelHeader}>
          <h2>{isMessages ? '최근 메시지' : '오늘 일정'}</h2>
          <button type="button">새로고침</button>
        </div>
        <div className={styles.list}>
          {isMessages
            ? messages.map((message) => (
                <div key={message.title} className={styles.listItem}>
                  <div>
                    <strong>{message.title}</strong>
                    <span>
                      {message.sender} · {message.time}
                    </span>
                  </div>
                  <button type="button">열기</button>
                </div>
              ))
            : scheduleList.map((schedule) => (
                <div key={schedule.course} className={styles.listItem}>
                  <div>
                    <strong>{schedule.course}</strong>
                    <span>
                      {schedule.time} · {schedule.room}
                    </span>
                  </div>
                  <button type="button">조정</button>
                </div>
              ))}
        </div>
      </div>
    </div>
  );
};
