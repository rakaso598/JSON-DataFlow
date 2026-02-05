import { JSONFilePreset } from 'lowdb/node';
import fs from 'fs/promises';
import path from 'path';

export async function getDb(collectionName) {
  const dbPath = `./data/db/${collectionName}.json`;
  const dirPath = path.dirname(dbPath);

  // 로컬 컴퓨터에 폴더가 없으면 생성
  await fs.mkdir(dirPath, { recursive: true });

  const defaultData = { data: [] };
  // 로컬에 있는 JSON 파일을 엔진 데이터로 로드
  const db = await JSONFilePreset(dbPath, defaultData);
  return db;
}