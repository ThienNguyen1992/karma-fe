import React, { useEffect } from "react";
import { http } from "../libs/http";

const SidebarCategories = () => {
  const [categories, setCategories] = React.useState([]);
  const [loading, setLoading] = React.useState(true);
  const [error, setError] = React.useState(null);

  useEffect(() => {
    let canceled = false;
    const fetchCategories = async () => {
      setLoading(true);
      setError(null);
      try {
        const response = await http.get("/categories");
        const data = response?.data?.data || [];
        if (!canceled) {
          setCategories(data);
          setLoading(false);
        }
      } catch (error) {
        if (!canceled) {
          setError(error?.response?.data?.message || "Can not load categories");
          setLoading(false);
          setError(null);
        }
      }
    };
    fetchCategories();
    return () => {
      canceled = true;
    };
  }, []);
  if (loading) {
    return <div>Loading...</div>;
  }
  if (error) {
    return <div className="alert alert-danger">{error}</div>;
  }
  return (
    <div className="sidebar-categories">
      <div className="head">Browse Categories</div>
      <ul className="main-categories">
        {categories.map((category) => (
          <li className="main-nav-list">
            <a href={`/products?category=${category.id}`} key={category.id}>
              <span className="lnr lnr-arrow-right" />
              {category.name}
              <span className="number">({category.Products.length})</span>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default SidebarCategories;
