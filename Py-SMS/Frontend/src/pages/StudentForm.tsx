import React from 'react';
import styles from './Form.module.css';

interface StudentFormProps {
  mode?: 'info';
}

const studentProfiles = [
  {
    name: '김지윤',
    studentId: '20241234',
    major: '컴퓨터공학',
    phone: '010-2314-5689',
    email: 'jiyoon.kim@myproject.ac.kr',
    status: '재학',
  },
  {
    name: '박세영',
    studentId: '20241235',
    major: '정보보호',
    phone: '010-9821-1773',
    email: 'seyoung.park@myproject.ac.kr',
    status: '재학',
  },
  {
    name: '최도윤',
    studentId: '20241236',
    major: '소프트웨어',
    phone: '010-4832-9044',
    email: 'doyoon.choi@myproject.ac.kr',
    status: '휴학',
  },
  {
    name: '이하린',
    studentId: '20241237',
    major: '데이터사이언스',
    phone: '010-7712-6103',
    email: 'harin.lee@myproject.ac.kr',
    status: '재학',
  },
];

export const StudentForm: React.FC<StudentFormProps> = () => {
  return (
    <div className={`page-wrap ${styles.page}`}>
      <div className={styles.pageHeader}>
        <div>
          <span className="badge">기본정보</span>
          <h1>학생 기본 정보</h1>
          <p>여러 학생의 기본 정보를 배너 형태로 확인합니다.</p>
        </div>
        <button type="button" className={styles.primaryButton}>
          학생 추가
        </button>
      </div>

      <div className={styles.bannerGrid}>
        {studentProfiles.map((student) => (
          <div key={student.studentId} className={styles.bannerCard}>
            <div className={styles.bannerHeader}>
              <div>
                <strong>{student.name}</strong>
                <span>
                  {student.studentId} · {student.major}
                </span>
              </div>
              <span className={styles.bannerStatus}>{student.status}</span>
            </div>
            <div className={styles.bannerBody}>
              <div>
                <span>연락처</span>
                <strong>{student.phone}</strong>
              </div>
              <div>
                <span>이메일</span>
                <strong>{student.email}</strong>
              </div>
            </div>
            <div className={styles.bannerActions}>
              <button type="button">프로필</button>
              <button type="button" className={styles.bannerGhost}>
                연락
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
