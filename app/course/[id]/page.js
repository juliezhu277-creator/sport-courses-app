import Link from 'next/link';
import { notFound } from 'next/navigation';
import { getCourseById } from '@/lib/courses';
import { CATEGORIES } from '@/lib/seedData';
import SubscribePanel from './SubscribePanel';

export const dynamic = 'force-dynamic';

export default async function CourseDetailPage({ params }) {
  let course = null;
  let dbError = null;
  try {
    course = await getCourseById(params.id);
  } catch (err) {
    dbError = err.message;
  }

  if (dbError) {
    return (
      <div className="notice notice-error">数据库连接异常:{dbError}</div>
    );
  }
  if (!course) notFound();

  const cat = CATEGORIES.find((c) => c.slug === course.category);

  return (
    <div>
      <Link href={`/courses/${course.category}`} className="back-link">
        ← 返回{cat ? cat.name : '课程列表'}
      </Link>

      <div className="detail-grid">
        <div>
          <div className="video-wrap">
            <video controls poster={course.thumbnail} preload="metadata">
              <source src={course.videoUrl} type="video/mp4" />
              你的浏览器不支持视频播放。
            </video>
          </div>
          <h2 className="section-title">课程介绍</h2>
          <p className="desc">{course.description}</p>
        </div>

        <SubscribePanel course={course} />
      </div>
    </div>
  );
}
