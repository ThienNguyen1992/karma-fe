import React, { useEffect, useState } from "react";
import { useLocation, useNavigate, useSearchParams } from "react-router-dom";

const SearchForm = ({ setOpen }) => {
  const navigate = useNavigate();
  const location = useLocation();
  const [keyword, setKeyword] = useState("");
  const [params] = useSearchParams();

  const q = location.pathname.startsWith("/products")
    ? params.get("q") || ""
    : "";

  useEffect(() => {
    setKeyword(q);
  }, [q]);

  const handleSubmit = (e) => {
    e.preventDefault();
    const params = new URLSearchParams(location.search);

    if (keyword.trim()) {
      params.set("q", keyword);
    } else {
      params.delete("q");
    }

    params.set("page", 1);
    navigate({
      pathname: "/products",
      search: params.toString(),
    });
  };

  const handleClear = () => {
    const params = new URLSearchParams(location.search);
    params.delete("q");
    params.set("page", 1);
    setKeyword("");
    setOpen(false);
    navigate({
      pathname: "/products",
      search: params.toString(),
    });
  };
  return (
    <form className="d-flex justify-content-between" onSubmit={handleSubmit}>
      <input
        type="text"
        className="form-control"
        id="search_input"
        placeholder="Search Here"
        value={keyword}
        onChange={(e) => setKeyword(e.target.value)}
      />
      {/* <button type="submit" className="btn">
        Search
      </button> */}
      <span
        className="lnr lnr-cross"
        id="close_search"
        title="Close Search"
        onClick={() => {
          handleClear();
        }}
      />
    </form>
  );
};
export default SearchForm;
