import { getDb } from '../core/database.js';
import { checkPermission } from '../middleware/auth.js';

export default async function (fastify) {
  // 1. 데이터 읽기
  fastify.get('/data/:collection', { preHandler: [checkPermission('READ')] }, async (req, reply) => {
    const db = await getDb(req.params.collection);
    return db.data;
  });

  // 2. 데이터 수정 (CRUD, 전체 교체)
  fastify.post('/data/:collection', { preHandler: [checkPermission('UPDATE')] }, async (req, reply) => {
    const db = await getDb(req.params.collection);
    db.data = req.body;
    await db.write();
    return { success: true };
  });

  // 3. 익스포트 (로컬 파일을 브라우저로 다운로드)
  fastify.get('/export/:collection', async (req, reply) => {
    const db = await getDb(req.params.collection);
    reply.header('Content-Disposition', `attachment; filename=${req.params.collection}.json`)
      .type('application/json')
      .send(JSON.stringify(db.data, null, 2));
  });

  // 4. 임포트 (외부 파일을 엔진 로컬 DB로 주입)
  fastify.post('/import/:collection', { preHandler: [checkPermission('CREATE')] }, async (req, reply) => {
    const file = await req.file();
    if (!file) return reply.code(400).send({ error: '파일 없음' });

    const buffer = await file.toBuffer();
    let content;
    try {
      content = JSON.parse(buffer.toString());
    } catch (e) {
      return reply.code(400).send({ error: 'JSON 파싱 오류' });
    }
    const db = await getDb(req.params.collection);
    db.data = Array.isArray(content) ? content : (content.data || []);
    await db.write();
    return { success: true };
  });
}