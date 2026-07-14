require('dotenv').config();
const mongoose = require('mongoose');
const { MongoClient } = mongoose.mongo;

const sourceUri = 'mongodb://127.0.0.1:27017/community_events';
const targetUri = process.env.MONGODB_URI;
const collections = ['users', 'events', 'registrations', 'feedbacks', 'notifications', 'reports'];

async function migrate() {
  if (!targetUri?.startsWith('mongodb+srv://')) throw new Error('MONGODB_URI must point to MongoDB Atlas');
  const source = new MongoClient(sourceUri); const target = new MongoClient(targetUri);
  await Promise.all([source.connect(), target.connect()]);
  const sourceDb = source.db('community_events'); const targetDb = target.db('community_events');
  const targetNames = new Set((await targetDb.listCollections().toArray()).map((item) => item.name));
  let targetTotal = 0; for (const name of collections) if (targetNames.has(name)) targetTotal += await targetDb.collection(name).countDocuments();
  if (targetTotal > 0) throw new Error('Atlas target is not empty; migration stopped to prevent duplicates');
  let copied = 0;
  for (const name of collections) {
    const documents = await sourceDb.collection(name).find({}).toArray();
    if (documents.length) await targetDb.collection(name).insertMany(documents, { ordered: true });
    console.log(`${name}: ${documents.length} copied`); copied += documents.length;
  }
  console.log(`Migration complete: ${copied} total documents copied`);
  await Promise.all([source.close(), target.close()]);
}
migrate().then(() => process.exit(0)).catch((error) => { console.error(`Migration failed: ${error.message}`); process.exit(1); });
