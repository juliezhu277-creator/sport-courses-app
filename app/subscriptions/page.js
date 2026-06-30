'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';

const PLAN_LABEL = { monthly: '月付', quarterly: '季付', yearly: '年付' };

export default function SubscriptionsPage() {
  const [email, setEmail] = useState('');
  const [subs, setSubs] = useState([]);
  const [loading, setLoading] = useState(true);

  async function load(userEmail) {
    if (!userEmail) {
      setSubs([]);
      setLoading(false);
      return;
    }
    setLoading(true);
    try {
      const res = await fetch(
        `/api/subscriptions?userEmail=${encodeURIComponent(userEmail)}`
      );
      const data = await res.json();
      setSubs(data.ok ? data.subscriptions : []);
    } catch {
      setSubs([]);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    const saved =
      typeof window !== 'undefined' ? localStorage.getItem('userEmail') : '';
    setEmail(saved || '');
    load(saved || '');
  }, []);

  return (
    <div>
      <h1 className="section-title" style={{ marginTop: 0 }}>
        我的订阅
      </h1>
      <p className="section-sub">
        订阅记录通过你的邮箱关联,保存在数据库中。
      </p>

      <div className="field" style={{ maxWidth: 420 }}>
        <label>查看邮箱对应的订阅</label>
        <div style={{ display: 'flex', gap: 10 }}>
          <input
            type="email"
            value={email}
            placeholder="you@example.com"
            onChange={(e) => setEmail(e.target.value)}
          />
          <button className="btn btn-primary" onClick={() => load(email)}>
            查询
          </button>
        </div>
      </div>

      {loading ? (
        <div className="empty">加载中…</div>
      ) : subs.length === 0 ? (
        <div className="empty">
          <span className="emoji">🛒</span>
          还没有订阅记录。去
          <Link href="/" style={{ color: 'var(--brand)' }}>
            {' '}
            首页{' '}
          </Link>
          挑一门喜欢的课程订阅吧!
        </div>
      ) : (
        <div>
          {subs.map((s) => (
            <div key={s.id} className="sub-item">
              <div className="left">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img
                  className="sub-thumb"
                  src={s.courseThumbnail}
                  alt={s.courseTitle}
                />
                <div>
                  <strong>{s.courseTitle}</strong>
                  <div className="card-meta">
                    <span>{PLAN_LABEL[s.plan] || s.plan}</span>
                    <span>
                      {new Date(s.createdAt).toLocaleDateString('zh-CN')}
                    </span>
                  </div>
                </div>
              </div>
              <div style={{ textAlign: 'right' }}>
                <div className="card-price">¥{s.amount}</div>
                <span className="tag" style={{ color: 'var(--accent)' }}>
                  {s.status === 'active' ? '生效中' : s.status}
                </span>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
