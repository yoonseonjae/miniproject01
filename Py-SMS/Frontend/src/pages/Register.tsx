import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '../components/common';
import styles from './Login.module.css';

const STORAGE_KEY = 'myProjectUser';

export const Register: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({
    name: '',
    username: '',
    password: '',
  });
  const [error, setError] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    setError('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formData.name || !formData.username || !formData.password) {
      setError('모든 항목을 입력하세요.');
      return;
    }
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ name: formData.name, role: '관리자' })
    );
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <div className={styles.header}>
          <h1>MY PROJECT 01</h1>
          <p>회원가입</p>
          <Link to="/" className={styles.homeLink}>
            홈으로 돌아가기
          </Link>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
          <Input
            label="이름"
            name="name"
            value={formData.name}
            onChange={handleChange}
            required
          />
          <Input
            label="아이디"
            name="username"
            value={formData.username}
            onChange={handleChange}
            required
          />
          <Input
            label="비밀번호"
            name="password"
            type="password"
            value={formData.password}
            onChange={handleChange}
            required
          />
          {error && <div className={styles.error}>{error}</div>}
          <Button type="submit" className={styles.submitButton}>
            가입 완료
          </Button>
          <p className={styles.linkText}>
            이미 계정이 있나요? <Link to="/login">로그인</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};
