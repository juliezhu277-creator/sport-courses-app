import './globals.css';
import Link from 'next/link';

export const metadata = {
  title: '动起来 · 运动课程',
  description: '跑步、游泳、健身操 —— 跟着视频练起来,喜欢就订阅',
};

export default function RootLayout({ children }) {
  return (
    <html lang="zh-CN">
      <body>
        <header className="site-header">
          <div className="container header-inner">
            <Link href="/" className="logo">
              🏃 动起来
            </Link>
            <nav className="nav">
              <Link href="/">首页</Link>
              <Link href="/courses/running">跑步</Link>
              <Link href="/courses/swimming">游泳</Link>
              <Link href="/courses/aerobics">健身操</Link>
              <Link href="/subscriptions" className="nav-cta">我的订阅</Link>
            </nav>
          </div>
        </header>
        <main className="container main">{children}</main>
        <footer className="site-footer">
          <div className="container">
            <p>© 2026 动起来 · 运动课程 MVP · 跟着视频,一起变健康</p>
          </div>
        </footer>
      </body>
    </html>
  );
}
