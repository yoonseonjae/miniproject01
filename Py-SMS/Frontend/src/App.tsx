import React, { useEffect } from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { Layout } from './components/layout';
import {
  Dashboard,
  Students,
  Courses,
  Grades,
  Login,
  Register,
  StudentForm,
  CourseForm,
  GradeForm,
  Enrollments,
  GradeStatistics,
  StudentPerformance,
  GradeDistribution,
  StudentPerformanceAnalytics,
  CourseStats,
} from './pages';

const App: React.FC = () => {
  useEffect(() => {
    const theme = window.localStorage.getItem('myProjectTheme');
    const accent = window.localStorage.getItem('myProjectAccent');
    const accentOptions = ['ember', 'sage', 'navy', 'plum', 'ochre'];
    if (theme === 'light' || theme === 'dark') {
      document.documentElement.setAttribute('data-theme', theme);
    } else {
      document.documentElement.setAttribute('data-theme', 'light');
    }
    if (accent && accentOptions.includes(accent)) {
      document.documentElement.setAttribute('data-accent', accent);
      return;
    }
    document.documentElement.setAttribute('data-accent', 'ember');
  }, []);

  return (
    <BrowserRouter>
      <Routes>
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/" element={<Layout />}>
          <Route index element={<Dashboard />} />
          <Route path="grades" element={<Grades />} />
          <Route path="grades/entry" element={<GradeForm />} />
          <Route path="grades/by-class" element={<GradeStatistics />} />
          <Route path="grades/by-student" element={<StudentPerformance />} />
          <Route path="classes" element={<Courses />} />
          <Route path="classes/manage" element={<CourseForm />} />
          <Route path="classes/schedule" element={<Enrollments mode="schedule" />} />
          <Route path="classes/assignments" element={<CourseStats mode="assignments" />} />
          <Route path="students" element={<Students mode="overview" />} />
          <Route path="students/info" element={<StudentForm mode="info" />} />
          <Route path="students/attendance" element={<StudentPerformanceAnalytics mode="attendance" />} />
          <Route path="students/grades" element={<GradeDistribution mode="studentGrades" />} />
          <Route path="students/assignments" element={<Students mode="assignments" />} />
          <Route path="students/counsel" element={<Students mode="counsel" />} />
          <Route path="messages" element={<Enrollments mode="messages" />} />
          <Route path="profile" element={<CourseStats mode="profile" />} />
          <Route path="help" element={<CourseStats mode="help" />} />
        </Route>
        <Route path="*" element={<Navigate to="/" replace />} />
      </Routes>
    </BrowserRouter>
  );
};

export default App;
