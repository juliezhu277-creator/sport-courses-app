import { getDb } from './mongodb';

// 序列化:去掉 Mongo 的 _id(ObjectId 不能直接传给客户端组件)
function serialize(doc) {
  if (!doc) return null;
  const { _id, ...rest } = doc;
  return rest;
}

export async function getAllCourses() {
  const db = await getDb();
  const docs = await db.collection('courses').find({}).toArray();
  return docs.map(serialize);
}

export async function getCoursesByCategory(category) {
  const db = await getDb();
  const docs = await db
    .collection('courses')
    .find({ category })
    .toArray();
  return docs.map(serialize);
}

export async function getCourseById(courseId) {
  const db = await getDb();
  const doc = await db.collection('courses').findOne({ courseId });
  return serialize(doc);
}
