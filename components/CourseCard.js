import Link from 'next/link';

export default function CourseCard({ course }) {
  return (
    <Link href={`/course/${course.courseId}`} className="card">
      <div className="card-thumb">
        <span className="card-badge">{course.level}</span>
        {/* 使用普通 img 避免额外的图片域名配置负担 */}
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={course.thumbnail} alt={course.title} loading="lazy" />
      </div>
      <div className="card-body">
        <h3>{course.title}</h3>
        <div className="card-meta">
          <span>⏱ {course.duration}</span>
          <span>👤 {course.coach}</span>
        </div>
        <div className="card-price">¥{course.priceMonthly}/月起</div>
      </div>
    </Link>
  );
}
