# 시니어 구직 앱 MVP

만 55세 이상 액티브 시니어를 위한 음성 AI 기반 간편한 채용공고 검색 서비스

## 프로젝트 개요

이 앱은 시니어들이 쉽게 일자리를 찾을 수 있도록 음성 인식과 AI 기술을 활용합니다.

### 핵심 기능

1. **음성/텍스트 검색**: 말하거나 입력해서 원하는 직무 검색
2. **AI 키워드 추출**: Claude API로 검색 의도 파악
3. **간소화된 UI**: 큰 글씨, 높은 대비, 큰 터치 영역
4. **채용공고 목록**: 직무 태그와 주요 정보 표시
5. **상세 페이지**: 일자리 세부 정보 확인
6. **AI 챗봇**: 사용 방법 도움말

## 기술 스택

- **Frontend**: React + Vite
- **스타일링**: Tailwind CSS v3 (시니어 친화적 커스텀)
- **라우팅**: React Router v6
- **AI**: Claude API (Anthropic)
- **음성**: Web Speech API
- **데이터베이스**: Supabase
- **배포**: Vercel

## 프로젝트 구조

```
senior-job-app/
├── src/
│   ├── components/      # 재사용 가능한 컴포넌트
│   ├── pages/           # 주요 페이지 (홈, 검색, 상세, 도움말)
│   ├── api/             # API 통신 로직
│   └── utils/           # 유틸리티 함수
├── public/              # 정적 파일
└── supabase/            # 데이터베이스 스키마
```

## 시작하기

### 1. 패키지 설치

```bash
npm install
```

### 2. 환경 변수 설정

`.env.example` 파일을 복사해서 `.env` 파일을 만들고 API 키를 입력하세요:

```bash
cp .env.example .env
```

`.env` 파일 내용:
```
VITE_ANTHROPIC_API_KEY=your_anthropic_api_key_here
VITE_SUPABASE_URL=your_supabase_url_here
VITE_SUPABASE_ANON_KEY=your_supabase_anon_key_here
```

### 3. 개발 서버 실행

```bash
npm run dev
```

브라우저에서 http://localhost:5173 열기

### 4. 빌드

```bash
npm run build
```

## 현재 구현 상태

✅ 프로젝트 구조 설정
✅ Tailwind CSS 시니어 친화 설정
✅ 4개 페이지 라우팅
✅ 홈 화면 UI (음성/텍스트 입력)
⏳ Web Speech API 음성 인식 (예정)
⏳ Claude API 연동 (예정)
⏳ Supabase 데이터베이스 (예정)
⏳ 채용공고 검색 기능 (예정)

## 시니어 접근성 고려사항

- **큰 글씨**: 기본 18px, 제목 32px+
- **높은 대비**: 진한 텍스트와 배경색 사용
- **큰 터치 영역**: 최소 44x44px (웹 접근성 권장)
- **명확한 포커스**: 4px 두께의 포커스 링
- **간단한 UI**: 불필요한 요소 최소화

## 다음 단계

1. Web Speech API로 음성 인식 구현
2. Claude API 키워드 추출 기능 연동
3. Supabase 데이터베이스 스키마 설계
4. 채용공고 API 연동
5. AI 챗봇 구현
6. Vercel 배포

## 라이선스

MIT
