# JSON-DataFlow

JSON 비즈니스 데이터 관리용 로컬 엔진 및 대시보드

<img width="1240" height="898" alt="image" src="https://github.com/user-attachments/assets/fb08b3b4-fa06-4949-a969-2939dfa7677d" />

## 설치 및 실행

1. 저장소 클론
   ```bash
   git clone <레포주소>
   cd JSON-DataFlow
   ```
2. 의존성 설치
   ```bash
   npm install
   ```
3. 서버 실행
   ```bash
   node app.js
   ```
4. 웹 대시보드 접속
   - 브라우저에서 http://localhost:3000

## 주요 기능
- JSON 기반 데이터 CRUD
- 파일 임포트/익스포트
- 권한별 접근 제어 (드롭다운 선택)
- PC 작업대에 최적화된 다크모드 UI

## 폴더 구조
- `app.js` : 메인 서버
- `public/` : 웹 대시보드
- `src/` : 엔진/미들웨어/라우트 코드
- `data/db/` : 로컬 데이터 저장소

