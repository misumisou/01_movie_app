# Movie App

간단한 영화 검색 및 즐겨찾기 앱입니다. React와 Vite를 사용해 빠르게 실행되며, OMDB API에서 영화 데이터를 가져와 화면에 보여줍니다.

## 주요 기능

- 영화 제목으로 검색어 입력 후 결과 검색
- OMDB API에서 영화 검색 결과 목록 표시
- 영화 항목을 즐겨찾기 목록에 추가
- 즐겨찾기 목록에서 영화 삭제
- 로컬스토리지에 즐겨찾기 자동 저장 및 불러오기
- 마우스 드래그로 가로 스크롤 이동 지원

## 사용 기술

- React
- Vite
- Bootstrap
- react-indiana-drag-scroll
- localStorage
- OMDB API
- 주요 함수: `getMovieRequest()`, `handleSearch()`, `handleHome()`, `addFavouriteMovie()`, `removeMovie()`, `saveToLocalStorage()`

## 실행 방법

1. 의존성 설치:

```bash
npm install
```

2. 개발 서버 실행:

```bash
npm run dev
```

3. 브라우저에서 표시된 로컬 주소로 접속

## 주요 파일

- `src/App.jsx` - 메인 앱 컴포넌트
- `src/components/MovieList.jsx` - 영화 목록 출력
- `src/components/MovieListHeading.jsx` - 섹션 제목 컴포넌트
- `src/components/SearchBox.jsx` - 검색 입력 및 버튼 컴포넌트

## 참고

OMDB API 키는 코드에 하드코딩되어 있으므로, 실제 배포 시에는 환경 변수로 관리하는 것이 좋습니다.
