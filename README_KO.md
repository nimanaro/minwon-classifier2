# 민원 자동분류 시스템

Next.js + TypeScript를 이용한 AI 기반 민원 자동분류 웹앱입니다.

## 🎯 기능

- **민원 텍스트 입력**: 사용자가 민원 내용을 입력
- **AI 자동분류**: LLM API를 이용한 자동분류
- **8개 카테고리 분류**:
  - 0: 민원행정
  - 1: 복지돌봄
  - 2: 안전재난
  - 3: 교통도로
  - 4: 환경위생
  - 5: 건축주택
  - 6: 교육문화
  - 7: 경제산업
- **결과 표시**: 카테고리명, 라벨 번호, 분류 근거 표시

## 🔒 보안 기능

- API Key는 `.env.local`에 저장하여 프론트엔드에 절대 노출 안 함
- 모든 API 호출은 백엔드에서만 처리
- 입력 검증 및 에러 처리

## 🚀 설치 및 실행

### 1. 환경 설정

```bash
# .env.local 파일 생성 (예시 참고)
cp .env.local.example .env.local
```

`.env.local` 파일에 다음 정보를 입력하세요:

```env
LLM_API_KEY=your-api-key-here
# 선택사항 (기본값: OpenAI API)
# LLM_API_ENDPOINT=https://api.openai.com/v1/chat/completions
# LLM_MODEL=gpt-3.5-turbo
```

### 2. 의존성 설치

```bash
npm install
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 `http://localhost:3000`으로 접속하세요.

## 📡 API 문서

### POST /api/classify

**요청 형식:**
```json
{
  "text": "민원 내용입니다"
}
```

**성공 응답 (200):**
```json
{
  "label": 0,
  "category": "민원행정",
  "reason": "행정 절차와 관련된 민원입니다"
}
```

**에러 응답:**
- **400**: 빈 입력 또는 형식 오류
  ```json
  {
    "error": "텍스트를 입력해주세요"
  }
  ```
- **500**: 분류 실패
  ```json
  {
    "error": "분류 중 오류가 발생했습니다"
  }
  ```

## 📁 프로젝트 구조

```
minwon-classifier2/
├── app/
│   ├── api/
│   │   └── classify/
│   │       └── route.ts          # API 엔드포인트
│   ├── page.tsx                  # 메인 UI
│   ├── layout.tsx                # 레이아웃
│   └── globals.css               # 글로벌 스타일
├── lib/
│   ├── constants.ts              # 카테고리 상수
│   └── llm.ts                    # LLM 호출 로직
├── .env.local                    # 환경 변수 (Git에 커밋하지 말 것)
├── .env.local.example            # 환경 변수 예시
└── package.json
```

## 🔧 사용 기술

- **프레임워크**: Next.js 16.2.10
- **언어**: TypeScript 5
- **스타일링**: Tailwind CSS 4
- **런타임**: Node.js
- **API**: OpenAI ChatGPT (또는 호환 LLM)

## ⚙️ LLM API 설정

### OpenAI API 사용

1. [OpenAI Platform](https://platform.openai.com)에서 API Key 발급
2. `.env.local`에 설정:
   ```env
   LLM_API_KEY=sk-your-key-here
   LLM_MODEL=gpt-3.5-turbo
   ```

### 다른 LLM 사용

호환되는 OpenAI 형식의 API 엔드포인트를 사용할 수 있습니다:

```env
LLM_API_KEY=your-api-key
LLM_API_ENDPOINT=https://your-api-endpoint/v1/chat/completions
LLM_MODEL=your-model-name
```

## 📝 주요 파일 설명

### [lib/constants.ts](lib/constants.ts)
- 8개 카테고리 정의
- TypeScript 타입 정의

### [lib/llm.ts](lib/llm.ts)
- LLM API 호출 로직
- 응답 검증
- 에러 처리

### [app/api/classify/route.ts](app/api/classify/route.ts)
- 입력 유효성 검사
- LLM 호출 조정
- 응답 반환

### [app/page.tsx](app/page.tsx)
- React 클라이언트 컴포넌트
- UI/UX 구현
- 사용자 상호작용 처리

## 🧪 테스트

다음과 같은 민원 예시로 테스트할 수 있습니다:

- "도로가 파여있어서 위험합니다" → 교통도로 (3)
- "쓰레기가 많이 쌓여있습니다" → 환경위생 (4)
- "학교 시설이 낡았습니다" → 교육문화 (6)
- "버스 노선을 추가해주세요" → 교통도로 (3)

## 📋 체크리스트

- [x] 프론트엔드 UI 구현
- [x] 백엔드 API 구현
- [x] 환경 변수 설정 예시
- [x] 에러 처리
- [x] 입력 검증
- [x] 응답 검증
- [x] 다크 모드 지원
- [x] Tailwind CSS 스타일링

## 🔒 보안 주의사항

1. **API Key 보안**:
   - `.env.local`은 절대 Git에 커밋하면 안 됨
   - `.gitignore`에 `.env.local` 추가됨

2. **CORS 설정**:
   - 프로덕션 배포 시 CORS 헤더 검토 필요

3. **입력 검증**:
   - 모든 사용자 입력은 백엔드에서 검증됨
   - XSS 공격 방지

## 📞 지원

문제가 발생하면 다음을 확인하세요:

1. `.env.local` 파일이 올바르게 설정되어 있는지 확인
2. LLM API Key 유효성 확인
3. 네트워크 연결 확인
4. 브라우저 콘솔의 에러 메시지 확인

---

**마지막 업데이트**: 2026-07-20
