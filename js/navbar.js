class MainNavbar extends HTMLElement {
  constructor() {
    super();
    // Attach a shadow DOM to encapsulate styles and markup
    this.attachShadow({ mode: "open" });
  }

  // Lifecycle method called when the component is added to the DOM
  connectedCallback() {
    this.render();
  }


  render() {
    this.shadowRoot.innerHTML = `
    <!-- 1. Import FontAwesome inside the Shadow DOM so your icons display -->
    <link rel="stylesheet" href="https://cdnjs.cloudflare.com/ajax/libs/font-awesome/6.7.2/css/all.min.css">

    <style>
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

    /* ---------- Navigation ---------- */

    .main-nav {
      background: #8d776a;
      color: white;
    }

    .nav-inner {
      min-height: 25px;
      display: flex;
      align-items: center;
      justify-content: space-between;
      max-width: 1200px; /* Optional fallback container styling */
      margin: 0 auto;
      padding: 0 15px;
    }

    .menu-toggle {
      display: none;
      border: none;
      background: transparent;
      color: white;
      font-size: 16px;
    }

    .nav-menu {
      display: flex;
      align-items: center;
      gap: 30px; /* Adjusted gap to fit items nicely */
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
    </style>

    <header class="site-header">
      <!-- Top Header -->
      <div class="top-header container">
        <form class="search-bar" role="search">
          <input type="search" class= "search-input" placeholder="Search..." aria-label="Search products" />
          <button type="button" aria-label="Search" class= 'search-btn'>
            <i class="fa-solid fa-magnifying-glass"></i>
          </button>
        </form>

        <!-- Fixed logo image path to absolute root path -->
        <a href="/" class="logo" aria-label="Olivia home">
          <img src="/images/logo.png" alt="Olivia Fashion Store" />
        </a>

        <div class="header-actions">
          <a href="/pages/wishlist.html" aria-label="Wishlist">
            <i class="fa-regular fa-heart"></i>
          </a>

          <a href="/pages/login.html" aria-label="My account">
            <i class="fa-regular fa-user"></i>
          </a>

          <a href="/pages/cart.html" class="cart-icon" aria-label="Shopping cart">
            <i class="fa-solid fa-cart-shopping"></i>
            <span class="cart-count">0</span>
          </a>
        </div>
      </div>

      <!-- Navigation -->
      <nav class="main-nav">
        <div class="nav-inner container">
          <button class="menu-toggle" type="button" aria-label="Toggle navigation" aria-expanded="false" aria-controls="nav-menu">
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

          <p class="shipping-text">Free shipping for orders over $200</p>
        </div>
      </nav>
    </header>
    `;
  } // Fixed: Removed the misplaced semicolon here!
}

// 4. Register the custom element to the browser
customElements.define("main-navbar", MainNavbar);
