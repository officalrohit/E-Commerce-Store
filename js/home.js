import { productData } from "./api.js";
import { showToast } from "./toast.js";

const productGrid = document.querySelector(".product-grid");
const topProducts = document.querySelector(".top-products");

async function renderData() {
  const data = await productData();

  function createStars(rating, maxStars = 5) {
    let starHtml = "";

    for (let i = 0; i <= maxStars; i++) {
      if (i <= Math.floor(rating)) {
        starHtml += "★";
      } else if (i === Math.ceil(rating) && rating % 1 >= 0.5) {
        starHtml += "★";
      } else {
        starHtml += "☆";
      }
    }
    return starHtml;
  }

  productGrid.innerHTML = data
    .map((e) => {
      if (e.rating.rate > 3 && e.rating.rate < 4.7) {
        return `<article class="product-card" data-category="featured" data-id =${e.id}>
        <div class="product-image">
        <img src=${e.image} alt="Floral two-piece outfit">
        
            <button class="wishlist-btn" aria-label="Add to wishlist">
            <i class="fa-regular fa-heart"></i>
            </button>
            
            <button class="quick-cart" aria-label="Add to cart">
            <i class="fa-solid fa-cart-shopping"></i>
            </button>
            </div>
            
            <div class="product-details">
            <div class="stars">${createStars(e.rating.rate)}</div>
            <h3>${e.title}</h3>
            
            <div class="price">
            <del>$${(e.price + (e.price * 10) / 100).toFixed(2)}</del>
            <span>$${e.price}</span>
            </div>
            </div>
            </article>
            `;
      }
    })
    .join("");

  function shortText(text, maxLength) {
    if (text.length > maxLength) {
      return text.slice(0, maxLength) + "...";
    }
    return text;
  }

  topProducts.innerHTML = data
    .map((e) => {
      if (e.rating.rate > 4.5) {
        return `
      <div class="seller-item">
      <div class="seller-image">
      <img src=${e.image} alt="Brown winter beanie">
      </div>
      
      <div class="seller-info">
      <div class="stars">${createStars(e.rating.rate)}</div>
      <p>${shortText(e.title, 35)}</p>
      <div class="price">
      <del>$${(e.price + (e.price * 10) / 100).toFixed(2)}</del>
      <span>$${e.price}</span>
      </div>
      </div>
      </div>
      `;
      }
    })
    .join("");

  const wishlistBtn = document.querySelectorAll(".product-card .wishlist-btn");
  let productIdArr = JSON.parse(localStorage.getItem("wishlist")) || [];

  wishlistBtn.forEach((e) => {
    e.addEventListener("click", function () {
      let productId = e.closest(".product-card").dataset.id;

      let index = productIdArr.indexOf(productId);

      if (index === -1) {
        productIdArr.push(productId);
        addToWishlist("wishlist", productIdArr);
        e.classList.add("isActive");
      } else {
        productIdArr.splice(index, 1);
        removeFromWishlist("wishlist", productId);
        e.classList.remove("isActive");
      }
    });
  });

  function addToWishlist(key, newArr) {
    let currentData = JSON.parse(localStorage.getItem(key)) || [];

    newArr.map((e) => {
      if (!currentData.includes(e)) {
        currentData.push(e);
      }
    });
    localStorage.setItem(key, JSON.stringify(currentData));
  }

  function removeFromWishlist(key, arr) {
    let currentData = JSON.parse(localStorage.getItem(key)) || [];

    let index = currentData.indexOf(arr);

    if (currentData.includes(arr)) {
      currentData.splice(index, 1);
      localStorage.setItem("wishlist", JSON.stringify(currentData));
    }
  }
  wishlistActive();
  addToCart();
  productDetail()
}

renderData();

function wishlistActive() {
  let savedWishlist = JSON.parse(localStorage.getItem("wishlist"));

  let element = document.querySelectorAll(".product-card");

  element.forEach((e) => {
    if (savedWishlist) {
      if (savedWishlist.includes(e.dataset.id)) {
        e.querySelector(".wishlist-btn").classList.add("isActive");
      }
    }
  });
}

function addToCart() {
  let quickCartBtns = document.querySelectorAll('.quick-cart')
  let quickCart = JSON.parse(localStorage.getItem("quickCart")) || [];
  const navbar = document.querySelector("main-navbar");

  quickCartBtns.forEach(e => {
    e.addEventListener('click', function () {
      let productId = e.closest('.product-card').dataset.id
      let index = quickCart.findIndex(e => e.id === productId && e.qty === 1)
      
      if (index === -1) {
        quickCart.push({
          id: productId,
          qty: 1
        });
        localStorage.setItem('quickCart', JSON.stringify(quickCart))
        navbar.shadowRoot.querySelector('.cart-count').innerHTML = quickCart.length
        showToast("Added to Cart", "Product added successfully!")
      } else {
        quickCart.splice(index, 1)
        localStorage.setItem('quickCart', JSON.stringify(quickCart))
        navbar.shadowRoot.querySelector('.cart-count').innerHTML = quickCart.length
        showToast("Remove from Cart", "Product Remove successfully!")
      }
    })
    
    navbar.shadowRoot.querySelector('.cart-count').innerHTML = quickCart.length
  })
}

export function productDetail() {
  let productImgs = document.querySelectorAll('.product-image img');

  productImgs.forEach(e => {
    e.addEventListener('click', function (event) {
      event.preventDefault();
      let productId = e.closest('.product-card').dataset.id;

      window.location.href = `./pages/product-details.html?id=${encodeURIComponent(productId)}`;
    })

  })
}