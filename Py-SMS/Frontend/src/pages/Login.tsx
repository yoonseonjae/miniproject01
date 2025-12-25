import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { Button, Card, Input } from '../components/common';
import styles from './Login.module.css';

const STORAGE_KEY = 'myProjectUser';

export const Login: React.FC = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ username: '', password: '' });
  const [error, setError] = useState('');

  const handleChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    setFormData({ ...formData, [event.target.name]: event.target.value });
    setError('');
  };

  const handleSubmit = (event: React.FormEvent) => {
    event.preventDefault();
    if (!formData.username || !formData.password) {
      setError('아이디와 비밀번호를 입력하세요.');
      return;
    }
    window.localStorage.setItem(
      STORAGE_KEY,
      JSON.stringify({ name: formData.username, role: '관리자' })
    );
    navigate('/');
  };

  return (
    <div className={styles.container}>
      <Card className={styles.card}>
        <div className={styles.header}>
          <h1>MY PROJECT 01</h1>
          <p>학생관리 플랫폼</p>
          <Link to="/" className={styles.homeLink}>
            홈으로 돌아가기
          </Link>
        </div>

        <form onSubmit={handleSubmit} className={styles.form}>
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
            로그인
          </Button>
          <p className={styles.linkText}>
            계정이 없나요? <Link to="/register">회원가입</Link>
          </p>
        </form>
      </Card>
    </div>
  );
};
