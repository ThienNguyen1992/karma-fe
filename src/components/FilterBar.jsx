import React from "react";

const FilterBar = ({
  onSortChange,
  sort,
  limit,
  handleOnLimitChange,
  page = 1,
  totalPage = 1,
  onPageChange,
}) => {
  const SORTS = [
    {
      value: "",
      label: "Default sorting",
    },
    {
      value: "newest",
      label: "Newest",
    },
    {
      value: "price-asc",
      label: "Price: Low to High",
    },
    {
      value: "price-desc",
      label: "Price: High to Low",
    },
    {
      value: "name-asc",
      label: "Name: A to Z",
    },
    {
      value: "name-desc",
      label: "Name: Z to A",
    },
  ];

  const numsTotalPage = Number(totalPage) || 1;
  const numPage = Number(page) || 1;

  const prevDisabled = numPage <= 1;
  const nextDisabled = numPage > numsTotalPage;

  const prevNumPage = prevDisabled ? 1 : numPage - 1;
  const nextNumPage = nextDisabled ? numsTotalPage : numPage + 1;

  const start = Math.max(1, numPage - 2);
  const end = Math.min(numsTotalPage, numPage + 4);
  const pages = [];
  for (let i = 1; i <= end; i++) {
    pages.push(i);
  }
  return (
    <div className="filter-bar d-flex flex-wrap align-items-center">
      <div className="sorting">
        <select
          className="nice-select"
          onChange={(e) => {
            onSortChange(e.target.value);
          }}
          value={sort}
        >
          {SORTS.map((sort) => {
            return <option value={sort.value}>{sort.label}</option>;
          })}
        </select>
      </div>
      <div className="sorting mr-auto">
        <select
          className="nice-select"
          value={limit}
          onChange={(e) => handleOnLimitChange(e.target.value)}
        >
          {[6, 9, 12].map((i) => {
            return <option value={i}>Show {i}</option>;
          })}
        </select>
      </div>
      <div className="pagination">
        <a
          href=""
          className="prev-arrow"
          onClick={() => onPageChange(prevNumPage)}
        >
          <i className="fa fa-long-arrow-left" aria-hidden="true" />
        </a>

        {start > 1 && (
          <a href="" className="dot-dot">
            <i className="fa fa-ellipsis-h" aria-hidden="true" />
          </a>
        )}
        {pages.map((p) => (
          <a
            key={p}
            onClick={() => onPageChange(p)}
            className={`${p === numPage ? "active" : ""}`}
          >
            {p}
          </a>
        ))}

        {end < numsTotalPage && (
          <a href="" className="dot-dot">
            <i className="fa fa-ellipsis-h" aria-hidden="true" />
          </a>
        )}
        <a
          href=""
          className="next-arrow"
          onClick={() => onPageChange(nextNumPage)}
        >
          <i className="fa fa-long-arrow-right" aria-hidden="true" />
        </a>
      </div>
    </div>
  );
};

export default FilterBar;
