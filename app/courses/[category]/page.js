import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCoursesByCategory } from '@/lib/courses';
import { CATEGORIES } from '@/lib/seedData';
import CourseCard from '@/components/CourseCard';

export const dynamic = 'force-dynamic';

export default async function CategoryPage({ params }) {
  const category = CATEGORIES.find((c) => c.slug === params.category);
  if (!category) notFound();

  let courses = [];
  let dbError = null;
  try {
    courses = await getCoursesByCategory(params.category);
  } catch (err) {
    dbError = err.message;
  }

  return (
    <div>
      <Link href="/" className="back-link">
        ← 返回首页
      </Link>
      <section className="hero">
        <h1>
          {category.emoji} {category.name}
        </h1>
        <p>{category.tagline}</p>
      </section>

      {dbError ? (
        <div className="notice notice-error">数据库连接异常:{dbError}</div>
      ) : courses.length === 0 ? (
        <div className="empty">
          <span className="emoji">🗂️</span>
          该分类暂无课程,稍后再来看看吧。
        </div>
      ) : (
        <div className="grid">
          {courses.map((course) => (
            <CourseCard key={course.courseId} course={course} />
          ))}
        </div>
      )}
    </div>
  );
}
