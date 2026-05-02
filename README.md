# Serene Planner

React와 Tailwind CSS로 만든 일정, 할 일, 메모 통합 웹앱입니다.

## 기능

- 홈 대시보드: 위치 기반 날씨, Recent Memos, 오늘의 일정/할 일 요약
- 하단 중앙 `+` 버튼: 일정 추가, 할 일 추가, 메모 추가 선택 메뉴
- 캘린더: 일정은 제목이 보이는 solid box, 할 일은 체크박스가 있는 dashed box로 구분
- 일정/할 일 입력: 연, 월, 일을 반드시 선택해야 저장
- 메모: 작성/수정/삭제 가능, 최신 메모가 홈에 즉시 반영
- 저장: 브라우저 `localStorage` 사용
- 날씨: `.env`에 `VITE_OPENWEATHER_API_KEY`를 넣으면 OpenWeatherMap API 사용

## 실행

```bash
npm install
npm run dev
```

OpenWeatherMap API를 연결하려면 `.env.example`을 참고해 `.env` 파일을 만들고 API 키를 넣어주세요.
