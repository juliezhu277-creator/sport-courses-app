// 独立的数据库填充脚本:把课程数据写入 MongoDB
// 运行方式: node scripts/seed.mjs  (会自动读取 .env.local)
import { MongoClient } from 'mongodb';
import { readFileSync } from 'fs';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { COURSES } from '../lib/seedData.js';

const __dirname = dirname(fileURLToPath(import.meta.url));

// 简单读取 .env.local
function loadEnv() {
  try {
    const envPath = join(__dirname, '..', '.env.local');
    const content = readFileSync(envPath, 'utf8');
    for (const line of content.split('\n')) {
      const trimmed = line.trim();
      if (!trimmed || trimmed.startsWith('#')) continue;
      const idx = trimmed.indexOf('=');
      if (idx === -1) continue;
      const key = trimmed.slice(0, idx).trim();
      const value = trimmed.slice(idx + 1).trim();
      if (!process.env[key]) process.env[key] = value;
    }
  } catch {
    // 忽略,使用已有环境变量
  }
}

loadEnv();

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'sportcourses';

if (!uri) {
  console.error('❌ 未找到 MONGODB_URI,请检查 .env.local');
  process.exit(1);
}

async function main() {
  const client = new MongoClient(uri);
  await client.connect();
  console.log('✅ 已连接 MongoDB');

  const db = client.db(dbName);
  const courses = db.collection('courses');

  // 用 courseId 作为唯一键,做幂等 upsert
  for (const c of COURSES) {
    await courses.updateOne(
      { courseId: c.courseId },
      { $set: c },
      { upsert: true }
    );
  }
  await courses.createIndex({ courseId: 1 }, { unique: true });

  const count = await courses.countDocuments();
  console.log(`✅ 课程已写入,当前课程总数: ${count}`);

  await client.close();
  console.log('✅ 完成');
}

main().catch((err) => {
  console.error('❌ 填充失败:', err.message);
  process.exit(1);
});
