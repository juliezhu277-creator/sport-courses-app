import Link from 'next/link';
import { getAllCourses } from '@/lib/courses';
import { CATEGORIES } from '@/lib/seedData';
import CourseCard from '@/components/CourseCard';

export const dynamic = 'force-dynamic';

export default async function HomePage() {
  let courses = [];
  let dbError = null;
  try {
    courses = await getAllCourses();
  } catch (err) {
    dbError = err.message;
  }

  const featured = courses.slice(0, 6);

  return (
    <div>
      <section className="hero">
        <h1>跟着视频动起来</h1>
        <p>
          跑步、游泳、健身操,挑一项你喜欢的运动,跟着专业教练的视频在家练习。喜欢就订阅,坚持成习惯。
        </p>
      </section>

      <h2 className="section-title">选择你喜欢的运动</h2>
      <div className="cat-grid">
        {CATEGORIES.map((cat) => (
          <Link
            key={cat.slug}
            href={`/courses/${cat.slug}`}
            className="cat-tile"
          >
            <div className="emoji">{cat.emoji}</div>
            <h3>{cat.name}</h3>
            <p>{cat.tagline}</p>
          </Link>
        ))}
      </div>

      <h2 className="section-title">热门课程</h2>
      {dbError ? (
        <div className="notice notice-error">
          数据库连接异常:{dbError}
        </div>
      ) : featured.length === 0 ? (
        <div className="notice notice-error">
          暂无课程数据。请访问 <code>/api/seed</code> 初始化课程。
        </div>
      ) : (
        <div className="grid">
          {featured.map((course) => (
            <CourseCard key={course.courseId} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
