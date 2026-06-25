import React, { useEffect, useState } from "react";
import MovieList from "./components/MovieList";
// 부트스트랩 CSS 사용 + 커스텀 App.css
import "bootstrap/dist/css/bootstrap.min.css";
import "./App.css";
import MovieListHeading from "./components/MovieListHeading";
import SearchBox from "./components/SearchBox";
import ScrollContainer from "react-indiana-drag-scroll";

export default function App() {
  // <State 설정>
  // useState, 배열 안 영화 객체 초기값 설정
  const [movies, setMovies] = useState([]);
  // useState, 검색어 설정
  const [searchValue, setSearchValue] = useState("");
  // useState, 선호작 설정 (초기값 로컬스토리지에서 가져옴/없으면 빈 문자열)
  const [favourites, setFavourites] = useState(
    JSON.parse(localStorage.getItem("favourites")) || [],
  );
  //////////////////////////////////////////////////////////////////////

  // <선호작 관련>
  // 선호작 로컬스토리지 문자열로 저장
  const saveToLocalStorage = (items) => {
    localStorage.setItem("favourites", JSON.stringify(items));
  };

  // 선호작 추가하기
  const addFavouriteMovie = (movie) => {
    if (favourites.some((f) => f.imdbID === movie.imdbID)) {
      alert("이미 추가된 영화입니다!");
      return;
    }
    const newList = [...favourites, movie]; // 기존 선호작에 새 영화 추가
    setFavourites(newList); // 선호작 업데이트
    saveToLocalStorage(newList); // 로컬스토리지 저장
  };

  // 선호작 제거하기
  const removeMovie = (movie) => {
    const newList = favourites.filter(
      (favourite) => favourite.imdbID !== movie.imdbID,
    );

    setFavourites(newList);
    saveToLocalStorage(newList);
  };
  //////////////////////////////////////////////////////////////////////

  // <영화 데이터 관련>
  // 영화 데이터 불러오기
  const getMovieRequest = async (searchValue) => {
    // 영화 데이터 url (백틱 안)
    const url = `http://www.omdbapi.com/?s=${searchValue}&apikey=1b09930e`;

    // 데이터 응답 받기
    // await 나오면 항상 함수 앞 async
    const response = await fetch(url);

    // 서버로 요청 후 http 통신으로 데이터 받음 (JSON: 문자열)
    // 자바스크립트 객체로 변환
    const data = await response.json();
    console.log(data.Search);
    // 데이터가 있을 때만 state에 저장
    if (data.Search) setMovies(data.Search);
  };

  // getMovieRequest(); // 함수 여기서 실행하면? => 요청 너무 빈번함
  //(리렌더링 될 때마다 실행됨)

  // // useEffect(함수, []); // 처음 한 번만 실행 (데이터 요청)
  // // StrictMode라서 두 번 출력됨
  // useEffect(() => {
  //   // 검색어 길이 4자 이상 요청
  //   if (searchValue.length > 3) {
  //     getMovieRequest(searchValue);
  //   }
  // }, [searchValue]); // 검색어 바뀔 때마다 요청

  const handleSearch = () => {
    if (searchValue.length > 0) {
      getMovieRequest(searchValue);
    }
  };

  const handleHome = () => {
    setSearchValue("");
    setMovies([]);
  };

  //////////////////////////////////////////////////////////////////////

  // <return문>
  return (
    <div className="container-fluid movie-app">
      <div className="row align-items-center my-4">
        {/* 컴포넌트 추가 */}
        <MovieListHeading heading="Movies" />
        <SearchBox
          searchValue={searchValue}
          setSearchValue={setSearchValue}
          handleSearch={handleSearch}
          handleHome={handleHome}
        />
      </div>
      <ScrollContainer className="row scroll-container">
        {/* 영화 리스트 컴포넌트 props, 영화 데이터 전달 */}
        <MovieList
          movies={movies}
          handleClick={addFavouriteMovie}
          addMovie={true}
        />
      </ScrollContainer>
      <div className="row align-items-center my-4">
        {/* 선호작 */}
        <MovieListHeading heading="내 선호작" />
      </div>
      <ScrollContainer className="row scroll-container">
        {/* 선호작 출력 */}
        <MovieList
          movies={favourites}
          handleClick={removeMovie}
          addMovie={false}
        />
      </ScrollContainer>
    </div>
  );
}
