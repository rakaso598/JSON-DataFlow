import Fastify from 'fastify';
import fastifyStatic from '@fastify/static';
import multipart from '@fastify/multipart';
import path from 'path';
import { fileURLToPath } from 'url';
import routes from './src/api/routes.js';

const fastify = Fastify({ logger: true });
const __dirname = path.dirname(fileURLToPath(import.meta.url));

// 1. 파일 업로드 기능 등록 (제한 설정)
fastify.register(multipart, {
  limits: { fileSize: 10 * 1024 * 1024 } // 10MB 제한
});

// 2. 정적 웹 페이지 서빙
fastify.register(fastifyStatic, {
  root: path.join(__dirname, 'public'),
  prefix: '/'
});

// 3. API 라우트 등록
fastify.register(routes, { prefix: '/api' });

// 엔진 시동
const start = async () => {
  try {
    await fastify.listen({ port: 3000, host: '0.0.0.0' });
    console.log(`
    🚀 엔진이 가동되었습니다!
    🌐 대시보드: http://localhost:3000
    📂 데이터 경로: ./data/db/
    `);
  } catch (err) {
    fastify.log.error(err);
    process.exit(1);
  }
};
start();