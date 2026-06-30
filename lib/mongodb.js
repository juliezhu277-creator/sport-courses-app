import { MongoClient } from 'mongodb';

const uri = process.env.MONGODB_URI;
const dbName = process.env.MONGODB_DB || 'sportcourses';

if (!uri) {
  throw new Error('缺少环境变量 MONGODB_URI,请在 .env.local 或 Vercel 项目设置中配置。');
}

let client;
let clientPromise;

// 在开发环境复用连接,避免热重载时反复建立连接
if (process.env.NODE_ENV === 'development') {
  if (!global._mongoClientPromise) {
    client = new MongoClient(uri);
    global._mongoClientPromise = client.connect();
  }
  clientPromise = global._mongoClientPromise;
} else {
  client = new MongoClient(uri);
  clientPromise = client.connect();
}

export async function getDb() {
  const connectedClient = await clientPromise;
  return connectedClient.db(dbName);
}

export default clientPromise;
