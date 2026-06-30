'use client';

import { useState, useEffect } from 'react';

const PLANS = [
  { key: 'monthly', label: '月付', months: 1, factor: 1, save: '' },
  { key: 'quarterly', label: '季付', months: 3, factor: 0.9, save: '9 折' },
  { key: 'yearly', label: '年付', months: 12, factor: 0.8, save: '8 折' },
];

export default function SubscribePanel({ course }) {
  const [liked, setLiked] = useState(false);
  const [plan, setPlan] = useState('monthly');
  const [email, setEmail] = useState('');
  const [name, setName] = useState('');
  const [status, setStatus] = useState(null); // {type, text}
  const [loading, setLoading] = useState(false);

  // 记住上次填写的邮箱/姓名 + 该课程的喜欢状态
  useEffect(() => {
    try {
      const savedEmail = localStorage.getItem('userEmail');
      const savedName = localStorage.getItem('userName');
      if (savedEmail) setEmail(savedEmail);
      if (savedName) setName(savedName);
      const likes = JSON.parse(localStorage.getItem('likes') || '[]');
      setLiked(likes.includes(course.courseId));
    } catch {}
  }, [course.courseId]);

  function toggleLike() {
    setLiked((prev) => {
      const next = !prev;
      try {
        const likes = JSON.parse(localStorage.getItem('likes') || '[]');
        const updated = next
          ? [...new Set([...likes, course.courseId])]
          : likes.filter((id) => id !== course.courseId);
        localStorage.setItem('likes', JSON.stringify(updated));
      } catch {}
      return next;
    });
  }

  const chosen = PLANS.find((p) => p.key === plan);
  const amount = Math.round(course.priceMonthly * chosen.months * chosen.factor);

  async function handleSubscribe() {
    setStatus(null);
    if (!email || !email.includes('@')) {
      setStatus({ type: 'error', text: '请填写有效的邮箱地址' });
      return;
    }
    setLoading(true);
    try {
      localStorage.setItem('userEmail', email);
      localStorage.setItem('userName', name);

      const res = await fetch('/api/subscriptions', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          courseId: course.courseId,
          plan,
          userName: name,
          userEmail: email,
        }),
      });
      const data = await res.json();
      if (data.ok) {
        setStatus({
          type: 'success',
          text: `订阅成功!已下单 ¥${data.amount}。可在"我的订阅"中查看。`,
        });
      } else {
        setStatus({ type: 'error', text: data.error || '订阅失败,请重试' });
      }
    } catch (err) {
      setStatus({ type: 'error', text: '网络错误:' + err.message });
    } finally {
      setLoading(false);
    }
  }

  return (
    <aside className="detail-panel">
      <h1>{course.title}</h1>
      <div className="tag-row">
        <span className="tag">⏱ {course.duration}</span>
        <span className="tag">👤 {course.coach}</span>
        <span className="tag">📊 {course.level}</span>
      </div>

      <div className="price-big">¥{amount}</div>
      <div className="price-sub">
        {chosen.label} · 原价 ¥{course.priceMonthly}/月
        {chosen.save && ` · 已享${chosen.save}`}
      </div>

      <div className="action-row">
        <button
          className={`btn btn-like ${liked ? 'liked' : ''}`}
          onClick={toggleLike}
        >
          {liked ? '❤️ 已喜欢' : '🤍 喜欢'}
        </button>
      </div>

      <div className="plans">
        {PLANS.map((p) => {
          const a = Math.round(course.priceMonthly * p.months * p.factor);
          return (
            <div
              key={p.key}
              className={`plan-option ${plan === p.key ? 'selected' : ''}`}
              onClick={() => setPlan(p.key)}
            >
              <span>
                {p.label} {p.save && <span className="save">({p.save})</span>}
              </span>
              <strong>¥{a}</strong>
            </div>
          );
        })}
      </div>

      <div className="field">
        <label>昵称(选填)</label>
        <input
          type="text"
          value={name}
          placeholder="你的昵称"
          onChange={(e) => setName(e.target.value)}
        />
      </div>
      <div className="field">
        <label>邮箱(用于关联你的订阅)</label>
        <input
          type="email"
          value={email}
          placeholder="you@example.com"
          onChange={(e) => setEmail(e.target.value)}
        />
      </div>

      <button
        className="btn btn-primary"
        style={{ width: '100%' }}
        onClick={handleSubscribe}
        disabled={loading}
      >
        {loading ? '提交中…' : `订阅并下单 · ¥${amount}`}
      </button>

      {status && (
        <div
          className={`notice ${
            status.type === 'success' ? 'notice-success' : 'notice-error'
          }`}
        >
          {status.text}
        </div>
      )}
    </aside>
  );
}
