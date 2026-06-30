import { NextResponse } from 'next/server';
import { getDb } from '@/lib/mongodb';
import { getCourseById } from '@/lib/courses';

export const dynamic = 'force-dynamic';

// 创建订阅(下单)
export async function POST(request) {
  try {
    const body = await request.json();
    const { courseId, plan, userName, userEmail } = body;

    if (!courseId || !userEmail) {
      return NextResponse.json(
        { ok: false, error: '缺少课程或邮箱信息' },
        { status: 400 }
      );
    }

    const course = await getCourseById(courseId);
    if (!course) {
      return NextResponse.json(
        { ok: false, error: '课程不存在' },
        { status: 404 }
      );
    }

    // 计算价格:月付原价,季付 9 折,年付 8 折
    const planMap = {
      monthly: { months: 1, factor: 1 },
      quarterly: { months: 3, factor: 0.9 },
      yearly: { months: 12, factor: 0.8 },
    };
    const chosen = planMap[plan] || planMap.monthly;
    const amount = Math.round(
      course.priceMonthly * chosen.months * chosen.factor
    );

    const subscription = {
      courseId: course.courseId,
      courseTitle: course.title,
      courseThumbnail: course.thumbnail,
      category: course.category,
      plan: plan || 'monthly',
      amount,
      userName: userName || '',
      userEmail,
      status: 'active',
      createdAt: new Date(),
    };

    const db = await getDb();
    const result = await db.collection('subscriptions').insertOne(subscription);

    return NextResponse.json({
      ok: true,
      message: '订阅成功',
      subscriptionId: result.insertedId.toString(),
      amount,
    });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}

// 查询某用户的订阅(按邮箱)
export async function GET(request) {
  try {
    const { searchParams } = new URL(request.url);
    const userEmail = searchParams.get('userEmail');
    if (!userEmail) {
      return NextResponse.json({ ok: true, subscriptions: [] });
    }

    const db = await getDb();
    const docs = await db
      .collection('subscriptions')
      .find({ userEmail })
      .sort({ createdAt: -1 })
      .toArray();

    const subscriptions = docs.map(({ _id, ...rest }) => ({
      id: _id.toString(),
      ...rest,
    }));

    return NextResponse.json({ ok: true, subscriptions });
  } catch (err) {
    return NextResponse.json(
      { ok: false, error: err.message },
      { status: 500 }
    );
  }
}
