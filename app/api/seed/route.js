import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { COURSES } from '@/lib/seedData';

export const dynamic = 'force-dynamic';

// 幂等填充:用 courseId upsert,可重复调用而不产生重复数据
export async function GET() {
  try {
    const db = await getDb();
    const courses = db.collection('courses');

    for (const c of COURSES) {
      await courses.updateOne(
        { courseId: c.courseId },
        { $set: c },
        { upsert: true }
      );
    }
    await courses.createIndex({ courseId: 1 }, { unique: true });

    const count = await courses.countDocuments();
    return NextResponse.json({ ok: true, message: '课程数据已填充', count });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}
