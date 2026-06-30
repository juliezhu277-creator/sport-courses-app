import { NextResponse } from 'next/server';
import { getAllCourses, getCoursesByCategory } from '@/lib/courses';

export const dynamic = 'force-dynamic';

export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const category = searchParams.get('category');
    const courses = category
      ? await getCoursesByCategory(category)
      : await getAllCourses();
    return NextResponse.json({ ok: true, courses });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}
