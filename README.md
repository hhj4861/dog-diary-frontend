# 🐕 강아지 일기장 (Dog Diary)

강아지별로 자동화된 일기장을 제공하는 웹 애플리케이션입니다. 카카오톡 채널과 MCP 서버를 연동하여 AI가 자동으로 일기를 생성합니다.

## 🚀 주요 기능

### ✨ **강아지별 관리**
- 여러 강아지를 등록하고 개별 관리
- 강아지별 프로필 정보 (이름, 품종, 생년월일, 주인 등)
- 강아지별 일기, 사진, 통계 분리

### 📱 **카카오톡 연동**
- 카카오톡 채널에 업로드된 강아지 사진 자동 동기화
- 사진별 처리 상태 관리 (대기 중, AI 분석 중, 완료)
- 일괄 처리 기능으로 여러 사진을 한 번에 분석

### 🤖 **AI 자동 일기 생성**
- MCP 서버와 연동하여 OpenAI를 통한 사진 분석
- 강아지의 표정, 행동, 환경을 분석하여 일기 자동 생성
- 생성된 일기는 홈페이지에 자동 업로드

### 📝 **일기 관리**
- 수동 일기 작성 및 편집
- AI 생성 일기와 수동 일기 구분
- 날짜별, 기분별, 활동별 분류
- 달력 형태로 일기 조회

### 📸 **사진 갤러리**
- 강아지별 사진 업로드 및 관리
- 태그 시스템으로 사진 분류
- 즐겨찾기 기능
- 사진 다운로드 지원

## 🔄 전체 프로세스

```
1. 카카오톡 채널에 강아지 사진 업로드
    ↓
2. 홈페이지에서 카카오톡 사진 자동 동기화
    ↓
3. 업로드된 사진을 MCP 서버로 전송
    ↓
4. MCP 서버에서 OpenAI를 통해 사진 분석
    ↓
5. AI가 생성한 일기를 응답으로 받음
    ↓
6. 홈페이지 홈에 자동으로 일기 업로드
```

## 🛠️ 기술 스택

- **Frontend**: Next.js 15, React 19, TypeScript
- **UI Framework**: Ant Design 5
- **Styling**: Tailwind CSS
- **Date Handling**: Day.js
- **Backend Integration**: MCP Server (Spring Boot)

## 📋 설치 및 실행

### 1. 의존성 설치
```bash
npm install
```

### 2. 개발 서버 실행
```bash
npm run dev
```

### 3. 브라우저에서 접속
```
http://localhost:3000
```

## 🔧 MCP 서버 연동 설정

### MCP 서버 요구사항
- Spring Boot 기반 서버
- OpenAI API 연동
- 이미지 분석 및 일기 생성 기능

### API 엔드포인트
```
POST /api/analyze-photo
```

### 요청 데이터
```json
{
  "photoId": "string",
  "dogId": "string",
  "dogName": "string",
  "dogBreed": "string",
  "timestamp": "ISO 8601"
}
```

### 응답 데이터
```json
{
  "success": true,
  "diary": {
    "title": "string",
    "content": "string",
    "mood": "string",
    "activities": ["string"]
  }
}
```

## 📱 사용 방법

### 1. 강아지 등록
- "강아지 관리" 탭에서 새 강아지 추가
- 이름, 품종, 생년월일, 주인 정보 입력

### 2. 카카오톡 연동
- "카카오톡 연동" 탭에서 사진 동기화
- 업로드된 사진을 AI 분석 요청
- 일괄 처리로 여러 사진을 한 번에 분석

### 3. 일기 확인
- "일기장" 탭에서 AI 생성 일기와 수동 일기 확인
- 달력 보기로 날짜별 일기 조회
- 사진 갤러리에서 업로드된 사진 관리

## 🎯 향후 개발 계획

- [ ] 실제 카카오톡 API 연동
- [ ] 데이터베이스 연동 (PostgreSQL, MongoDB)
- [ ] 사용자 인증 시스템
- [ ] 모바일 앱 개발
- [ ] 소셜 미디어 공유 기능
- [ ] 강아지 건강 관리 기능

## 🤝 기여하기

1. Fork the Project
2. Create your Feature Branch (`git checkout -b feature/AmazingFeature`)
3. Commit your Changes (`git commit -m 'Add some AmazingFeature'`)
4. Push to the Branch (`git push origin feature/AmazingFeature`)
5. Open a Pull Request

## 📄 라이선스

이 프로젝트는 MIT 라이선스 하에 배포됩니다. 자세한 내용은 `LICENSE` 파일을 참조하세요.

## 📞 문의

프로젝트에 대한 문의사항이 있으시면 이슈를 생성해주세요.

---

**Made with ❤️ for our beloved dogs**
