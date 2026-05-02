# Serene Planner

React와 Tailwind CSS로 만든 일정, 할 일, 메모 통합 웹앱입니다.

## 기능

- 홈 대시보드: 위치 기반 날씨, Recent Memos, 오늘 일정/할 일 요약
- 하단 중앙 `+` 버튼: 일정 추가, 할 일 추가, 메모 추가 메뉴
- 캘린더: 일정은 solid box, 할 일은 dashed box와 체크박스로 구분
- 일정/할 일 추가 시 날짜 필수 검증
- 메모 작성/수정/삭제 및 홈 최신 메모 실시간 반영
- 브라우저 `localStorage` 저장
- `.env`의 `VITE_OPENWEATHER_API_KEY`로 OpenWeatherMap API 연동

## 로컬 실행

```bash
npm install
npm run dev
```

## GitHub Pages 배포

이 프로젝트는 Vite 앱이라 소스 파일을 그대로 GitHub Pages에 올리면 흰 화면이 나올 수 있습니다.

1. GitHub 저장소의 `Settings > Pages`로 이동합니다.
2. `Build and deployment > Source`를 `GitHub Actions`로 바꿉니다.
3. `main` 브랜치에 push합니다.
4. `.github/workflows/deploy.yml`이 `npm run build`를 실행하고 `dist` 폴더를 Pages에 배포합니다.

OpenWeatherMap API를 쓰려면 `.env.example`을 참고해 `.env` 파일을 만들고 키를 넣어 주세요.
