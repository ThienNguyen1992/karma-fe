import SidebarCategories from "../components/SidebarCategories";
import SidebarFilter from "../components/SidebarFilter";
import FilterBar from "../components/FilterBar";
import SingleProduct from "./SinggleProduct";
import { useEffect, useMemo, useState } from "react";
import { http } from "../libs/http";
import { useSearchParams } from "react-router-dom";
const ProductList = () => {
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [searchParams, setSearchParams] = useSearchParams();
  const [limit, setLimit] = useState(9);
  const [totalPage, setTotalPage] = useState(1);

  const category = searchParams.get("category") || "";
  const sort = searchParams.get("sort") || "";
  const page = searchParams.get("page") || 1;
  const min = Number(searchParams.get("min")) || 0;
  const max = Number(searchParams.get("max")) || 4000;
  const [priceRange, setPriceRange] = useState([min, max]);

  const q = searchParams.get("q") || "";

  const queryString = useMemo(() => {
    const p = new URLSearchParams();
    p.set("limit", limit);
    p.set("page", page);
    if (category) {
      p.set("categoryId", category);
    }
    if (sort) {
      p.set("sort", sort);
    }
    if (min) p.set("minPrice", min);
    if (max) p.set("maxPrice", max);
    if (q) p.set("search", q);

    return p.toString();
  }, [category, sort, limit, page, min, max, q]);

  useEffect(() => {
    let canceled = false;
    const fetchProducts = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await http.get(`/products?${queryString}`);
        const data = response?.data?.data?.products || [];
        if (!canceled) {
          setProducts(data);
          setLoading(false);
          setError(null);
          setTotalPage(response?.data?.data.pagination.totalPages);
        }
      } catch (error) {
        if (!canceled) {
          setError(error?.response?.data?.message || "Can not load products");
          setLoading(false);
        }
      }
    };
    fetchProducts();
    return () => {
      canceled = true;
    };
  }, [queryString]);

  function handlePriceChange(value) {
    setPriceRange(value);
    const next = new URLSearchParams(searchParams);
    if (value[0] === null) next.delete("min");
    else next.set("min", String(value[0]));
    if (value[1] === null) next.delete("max");
    else next.set("max", String(value[1]));
    next.set("page", 1);
    setSearchParams(next);
  }

  const handleOnSortChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.delete("sort");
    } else {
      next.set("sort", value);
    }
    next.set("page", 1);
    setSearchParams(next);
  };

  const onPageChange = (value) => {
    const next = new URLSearchParams(searchParams);
    if (!value) {
      next.set("page", 1);
    }
    next.set("page", value);
    setSearchParams(next);
  };

  const handleOnLimitChange = (value) => {
    const next = new URLSearchParams(searchParams);
    next.set("page", 1);
    setSearchParams(next);
    setLimit(value);
  };

  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }

  return (
    <div className="container">
      <div className="row">
        <div className="col-xl-3 col-lg-4 col-md-5">
          {/* Sidebar category */}
          <SidebarCategories />
          <SidebarFilter priceRange={priceRange} onChange={handlePriceChange} />
        </div>
        <div className="col-xl-9 col-lg-8 col-md-7">
          {/* Start Filter Bar */}
          <FilterBar
            sort={sort}
            onSortChange={handleOnSortChange}
            limit={limit}
            handleOnLimitChange={handleOnLimitChange}
            page={page}
            totalPage={totalPage}
            onPageChange={onPageChange}
          />
          {/* End Filter Bar */}
          {/* Start Best Seller */}
          <section className="lattest-product-area pb-40 category-list">
            <div className="row">
              {/* single product */}
              {products.map((product) => (
                <SingleProduct key={product.id} product={product} />
              ))}
            </div>
          </section>
          {/* End Best Seller */}
          {/* Start Filter Bar */}
          <FilterBar
            sort={sort}
            onSortChange={handleOnSortChange}
            limit={limit}
            handleOnLimitChange={handleOnLimitChange}
            page={page}
            totalPage={totalPage}
            onPageChange={onPageChange}
          />
          {/* End Filter Bar */}
        </div>
      </div>
    </div>
  );
};

export default ProductList;
