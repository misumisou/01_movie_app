// props 받아와서 handleChange 발생 시 event, setSearchValue 실행
const SearchBox = ({
  searchValue,
  setSearchValue,
  handleSearch,
  handleHome,
}) => {
  const handleChange = (e) => {
    setSearchValue(e.target.value);
  };

  return (
    <div className="col col-sm-4 me-5 d-flex">
      <input
        className="form-control"
        style={{ minWidth: "0" }}
        // searchValue 변화 시 handleChange 실행
        value={searchValue}
        onChange={handleChange}
        placeholder="영화 검색..."
      />
      <button className="search-btn ms-2" onClick={handleSearch}>
        검색
      </button>
      <button className="home-btn ms-2" onClick={handleHome}>
        홈
      </button>
    </div>
  );
};

export default SearchBox;
