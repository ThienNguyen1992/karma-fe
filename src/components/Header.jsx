import { useEffect, useState } from "react";
import SearchForm from "./SearchForm";
export default function Header() {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const currentPath = window.location.pathname;
    const navItems = document.querySelectorAll(
      "#navbarSupportedContent .nav-item"
    );

    navItems.forEach((item) => {
      const links = item.querySelector(".nav-link");
      if (links && links.getAttribute("href") === currentPath) {
        item.classList.add("active");
      } else {
        item.classList.remove("active");
      }
    });
  });
  return (
    <>
      <header className="header_area sticky-header">
        <div className="main_menu">
          <nav className="navbar navbar-expand-lg navbar-light main_box">
            <div className="container">
              {/* Brand and toggle get grouped for better mobile display */}
              <a className="navbar-brand logo_h" href="/ ">
                <img src="/img/logo.png" />
              </a>
              <button
                className="navbar-toggler"
                type="button"
                data-toggle="collapse"
                data-target="#navbarSupportedContent"
                aria-controls="navbarSupportedContent"
                aria-expanded="false"
                aria-label="Toggle navigation"
              >
                <span className="icon-bar" />
                <span className="icon-bar" />
                <span className="icon-bar" />
              </button>
              {/* Collect the nav links, forms, and other content for toggling */}
              <div
                className="collapse navbar-collapse offset"
                id="navbarSupportedContent"
              >
                <ul className="nav navbar-nav menu_nav ml-auto">
                  <li className="nav-item">
                    <a className="nav-link" href="/">
                      Home
                    </a>
                  </li>
                  <li className="nav-item">
                    <a className="nav-link" href="/contact">
                      Contact
                    </a>
                  </li>
                </ul>
                <ul class="nav navbar-nav navbar-right">
                  <li class="nav-item">
                    <a href="#" class="cart">
                      <span class="ti-bag"></span>
                    </a>
                  </li>
                  <li class="nav-item">
                    <button
                      class="search"
                      type="button"
                      onClick={() => {
                        setOpen(!open);
                      }}
                    >
                      <span class="lnr lnr-magnifier" id="search"></span>
                    </button>
                  </li>
                </ul>
              </div>
            </div>
          </nav>
        </div>
        {open && (
          <div className="search_input" id="search_input_box">
            <div className="container">
              <SearchForm setOpen={setOpen} />
            </div>
          </div>
        )}
      </header>
    </>
  );
}
