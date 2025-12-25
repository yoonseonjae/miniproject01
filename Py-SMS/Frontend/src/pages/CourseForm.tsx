import React, { useState } from 'react';
import styles from './Form.module.css';

export const CourseForm: React.FC = () => {
  const [courseName, setCourseName] = useState('컴퓨터 구조');
  const [room, setRoom] = useState('C-305');
  const [time, setTime] = useState('화/목 13:00');

  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.pageHeader}>
        <div>
          <span className="badge">수업등록/편집</span>
          <h1>수업 개설 관리</h1>
          <p>수업 정보를 입력하고 시간표를 업데이트하세요.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          저장
        </button>
      </div>

      <div className={styles.formGrid}>
        <div className={styles.formPanel}>
          <label>
            과목명
            <input value={courseName} onChange={(event) => setCourseName(event.target.value)} />
          </label>
          <label>
            강의실
            <input value={room} onChange={(event) => setRoom(event.target.value)} />
          </label>
          <label>
            강의 시간
            <input value={time} onChange={(event) => setTime(event.target.value)} />
          </label>
          <label>
            담당 교수
            <input placeholder="담당 교수 이름" />
          </label>
          <label>
            강의 소개
            <textarea rows={4} placeholder="강의 소개 및 목표를 입력하세요." />
          </label>
        </div>
        <div className={styles.formPanel}>
          <div className={styles.panelHeader}>
            <h2>수강 신청 현황</h2>
            <button type="button">대기자 보기</button>
          </div>
          <div className={styles.rosterList}>
            <div className={styles.rosterItem}>
              <input type="checkbox" defaultChecked />
              <div>
                <strong>김지윤</strong>
                <span>20241234</span>
              </div>
              <span>승인</span>
            </div>
            <div className={styles.rosterItem}>
              <input type="checkbox" defaultChecked />
              <div>
                <strong>박세영</strong>
                <span>20241235</span>
              </div>
              <span>승인</span>
            </div>
            <div className={styles.rosterItem}>
              <input type="checkbox" />
              <div>
                <strong>최도윤</strong>
                <span>20241236</span>
              </div>
              <span>대기</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
