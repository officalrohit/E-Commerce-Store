
class MainNavbar extends HTMLElement {
  constructor() {
    super();
    this.attachShadow({ mode: "open" });
  }

  connectedCallback() {
    this.render();
    this.setupEvents();
  }

  setupEvents() {
    const shadow = this.shadowRoot;

    // Mobile hamburger menu
    const menuToggle = shadow.querySelector(".menu-toggle");
    const navMenu = shadow.querySelector(".nav-menu");

    menuToggle.addEventListener("click", () => {
      const isOpen = navMenu.classList.toggle("is-open");

      menuToggle.setAttribute("aria-expanded", String(isOpen));

      menuToggle.innerHTML = isOpen
        ? '<i class="fa-solid fa-xmark"></i>'
        : '<i class="fa-solid fa-bars"></i>';
    });

    // Close menu after selecting a link
    navMenu.querySelectorAll("a").forEach((link) => {
      link.addEventListener("click", () => {
        navMenu.classList.remove("is-open");
        menuToggle.setAttribute("aria-expanded", "false");
        menuToggle.innerHTML = '<i class="fa-solid fa-bars"></i>';
      });
    });

    // Search functionality
    const searchForm = shadow.querySelector(".search-bar");
    const searchInput = shadow.querySelector(".search-input");
    const searchButton = shadow.querySelector(".search-btn");

    searchForm.addEventListener("submit", (event) => {
      event.preventDefault();

      const query = searchInput.value.trim();

      if (query) {
        window.location.href =
          `/pages/search.html?q=${encodeURIComponent(query)}`;
      }
    });

    searchButton.addEventListener("click", () => {
      searchForm.requestSubmit();
    });
  }

  render() {
    this.shadowRoot.innerHTML = `
      <link
        rel="stylesheet"
        href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css"
      >

      <style>
        * {
          box-sizing: border-box;
        }

        :host {
          display: block;
          width: 100%;
          font-family: Arial, sans-serif;
          position: relative;
          z-index: 1000;
        }

        /* =================================
           ORIGINAL DESKTOP LAYOUT
        ================================= */

        .container {
          width: min(100% - 40px, 1400px);
          margin-inline: auto;
        }

        .top-header {
          min-height: 60px;
          display: grid;
          grid-template-columns: 1fr 1fr 1fr;
          align-items: center;
          position: relative;
        }

        .search-bar {
          display: flex;
          align-items: center;
          width: 280px;
          height: 30px;
          border: 1px solid #e3dfdc;
          border-radius: 30px;
          overflow: hidden;
        }

        .search-bar input {
          width: 100%;
          min-width: 0;
          height: 100%;
          border: none;
          outline: none;
          padding: 0 12px;
          font-size: 13px;
          background: transparent;
        }

        .search-bar input::placeholder {
          color: #999;
        }

        .search-bar button {
          flex-shrink: 0;
          width: 30px;
          height: 30px;
          border: none;
          border-radius: 50%;
          background: #8d776a;
          color: white;
          font-size: 10px;
          cursor: pointer;
        }

        .search-bar button:hover {
          background: #6e584c;
        }

        .logo {
          display: flex;
          justify-content: center;
          align-items: center;
        }

        .logo img {
          display: block;
          width: 150px;
          max-height: 38px;
          object-fit: contain;
        }

        .header-actions {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          gap: 15px;
          color: #777;
        }

        .header-actions a {
          position: relative;
          display: inline-flex;
          align-items: center;
          justify-content: center;
          font-size: 20px;
          transition: color 0.2s ease;
          color: #777;
          text-decoration: none;
        }

        .header-actions a:hover {
          color: var(--dark-brown, #5C3A1A);
        }

        .cart-count {
          position: absolute;
          top: -8px;
          right: -9px;
          display: grid;
          place-items: center;
          width: 14px;
          height: 14px;
          border-radius: 50%;
          background: #8d776a;
          color: white;
          font-size: 8px;
        }

        /* Navigation */

        .main-nav {
          background: #8d776a;
          color: white;
        }

        .nav-inner {
          min-height: 25px;
          display: flex;
          align-items: center;
          justify-content: space-between;
          max-width: 1200px;
          margin: 0 auto;
          padding: 0 15px;
          position: relative;
        }

        .menu-toggle {
          display: none;
          border: none;
          background: transparent;
          color: white;
          font-size: 16px;
          cursor: pointer;
        }

        .nav-menu {
          display: flex;
          align-items: center;
          gap: 30px;
          flex: 1;
          list-style: none;
          margin: 0;
          padding: 0;
        }

        .nav-menu li {
          display: flex;
          align-items: center;
        }

        .nav-menu a {
          display: block;
          padding: 7px 0;
          white-space: nowrap;
          font-size: 13px;
          transition: opacity 0.2s ease;
          color: white;
          text-decoration: none;
        }

        .nav-menu a:hover {
          opacity: 0.7;
        }

        .shipping-text {
          display: flex;
          align-items: center;
          justify-content: flex-end;
          margin-left: 15px;
          padding-left: 10px;
          border-left: 1px solid rgba(255, 255, 255, 0.35);
          white-space: nowrap;
          font-size: 13px;
        }

        /* =================================
           TABLET & MOBILE ONLY
           Desktop rules above stay unchanged
        ================================= */

        @media (max-width: 768px) {

          /* Logo and action icons stay on first row */
          .top-header {
            grid-template-columns: 1fr auto;
            column-gap: 12px;
            row-gap: 10px;
            padding-top: 12px;
          }

          .logo {
            grid-column: 1;
            grid-row: 1;
            justify-content: flex-start;
          }

          .header-actions {
            grid-column: 2;
            grid-row: 1;
            gap: 16px;
          }

          .logo img {
            width: 125px;
            max-width: 100%;
          }

          /* Search bar moves to second row */
          .search-bar {
            grid-column: 1 / -1;
            grid-row: 2;
            width: 100%;
            height: 36px;
            margin-bottom: 12px;
          }

          .search-bar button {
            width: 34px;
            height: 34px;
          }

          /* Mobile navigation bar */
          .nav-inner {
            min-height: 44px;
            gap: 10px;
          }

          .menu-toggle {
            display: flex;
            align-items: center;
            justify-content: center;
            flex-shrink: 0;
            width: 36px;
            height: 36px;
            border-radius: 5px;
          }

          .menu-toggle:hover {
            background: rgba(255, 255, 255, 0.12);
          }

          .shipping-text {
            margin-left: auto;
            padding-left: 0;
            border-left: none;
            font-size: 11px;
            white-space: normal;
            text-align: right;
            line-height: 1.4;
          }

          /* Dropdown navigation */
          .nav-menu {
            position: absolute;
            top: 100%;
            left: 0;
            right: 0;
            z-index: 1001;

            display: flex;
            flex-direction: column;
            align-items: stretch;
            gap: 0;
            flex: none;

            padding: 6px 20px 12px;
            background: #8d776a;
            box-shadow: 0 10px 18px rgba(0, 0, 0, 0.12);

            visibility: hidden;
            opacity: 0;
            pointer-events: none;
            transform: translateY(-8px);

            transition:
              opacity 0.25s ease,
              transform 0.25s ease,
              visibility 0.25s ease;
          }

          .nav-menu.is-open {
            visibility: visible;
            opacity: 1;
            pointer-events: auto;
            transform: translateY(0);
          }

          .nav-menu li {
            display: block;
            width: 100%;
            border-bottom: 1px solid rgba(255, 255, 255, 0.15);
          }

          .nav-menu li:last-child {
            border-bottom: none;
          }

          .nav-menu a {
            display: block;
            width: 100%;
            padding: 12px 0;
            white-space: normal;
            font-size: 13px;
          }
        }

        /* Small mobile screens */

        @media (max-width: 420px) {
          .container {
            width: calc(100% - 24px);
          }

          .logo img {
            width: 105px;
          }

          .header-actions {
            gap: 12px;
          }

          .header-actions a {
            font-size: 18px;
          }

          .shipping-text {
            max-width: 190px;
            font-size: 10px;
          }
        }

        @media (prefers-reduced-motion: reduce) {
          *,
          *::before,
          *::after {
            transition-duration: 0.01ms !important;
          }
        }
      </style>

      <header class="site-header">

        <!-- Top Header -->
        <div class="top-header container">

          <form class="search-bar" role="search">
            <input
              type="search"
              class="search-input"
              placeholder="Search..."
              aria-label="Search products"
            >

            <button
              type="submit"
              aria-label="Search"
              class="search-btn"
            >
              <i class="fa-solid fa-magnifying-glass"></i>
            </button>
          </form>

          <a href="/" class="logo" aria-label="Olivia home">
            <img src="/images/logo.png" alt="Olivia Fashion Store">
          </a>

          <div class="header-actions">

            <a href="/pages/wishlist.html" aria-label="Wishlist">
              <i class="fa-regular fa-heart"></i>
            </a>

            <a href="/pages/login.html" aria-label="My account">
              <i class="fa-regular fa-user"></i>
            </a>

            <a
              href="/pages/cart.html"
              class="cart-icon"
              aria-label="Shopping cart"
            >
              <i class="fa-solid fa-cart-shopping"></i>
              <span class="cart-count">0</span>
            </a>

          </div>
        </div>

        <!-- Navigation -->
        <nav class="main-nav" aria-label="Main navigation">

          <div class="nav-inner container">

            <button
              class="menu-toggle"
              type="button"
              aria-label="Toggle navigation"
              aria-expanded="false"
              aria-controls="nav-menu"
            >
              <i class="fa-solid fa-bars"></i>
            </button>

            <ul class="nav-menu" id="nav-menu">
              <li><a href="/">Home</a></li>
              <li><a href="/pages/fashion.html">Fashion</a></li>
              <li><a href="/pages/men.html">Men</a></li>
              <li><a href="/pages/women.html">Women</a></li>
              <li><a href="/pages/about.html">About Us</a></li>
              <li><a href="/pages/cosmetic.html">Cosmetic</a></li>
              <li><a href="/pages/products.html">Shop</a></li>
              <li><a href="/pages/blog.html">Blog</a></li>
              <li><a href="/pages/contact.html">Contact Us</a></li>
            </ul>

            <p class="shipping-text">
              Free shipping for orders over $200
            </p>

          </div>
        </nav>

      </header>
    `;
  }
}

if (!customElements.get("main-navbar")) {
  customElements.define("main-navbar", MainNavbar);
}
