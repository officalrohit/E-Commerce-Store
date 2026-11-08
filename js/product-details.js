import { productData } from "./api.js";
import { showToast } from "./toast.js";

const urlParams = new URLSearchParams(window.location.search);

const productId = urlParams.get("id");


async function renderProduct() {
  let data = await productData();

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

  data.map((e) => {
    if (productId == e.id) {
      document.querySelector(".product-page").dataset.id = e.id;
      document.querySelector(".product-gallery").dataset.productCategory =
        `${e.category}`;
      let currentPage = (document.querySelector(".current-page").textContent =
        `${e.title}`);
      let productImage = (document.querySelector(".product-image").src =
        `${e.image}`);
      let productName = (document.querySelector(
        ".product-heading h1",
      ).textContent = `${e.title}`);
      let description = (document.querySelector(
        ".product-description",
      ).textContent = `${e.description}`);
      let currentPrice = (document.querySelector(".current-price").textContent =
        `$${e.price}`);
      let mrpPrice = (document.querySelector(".product-price del").textContent =
        `$${(e.price + (e.price * 10) / 100).toFixed(2)}`);
      let discount = (document.querySelector(".discount-badge").textContent =
        `10% OFF`);
      let rating = (document.querySelector(".rating-stars span").innerHTML =
        `${createStars(e.rating.rate)}`);
    }
  });

  let relatedProducts = document.querySelector(".related-grid");
  let productCategory =
    document.querySelector(".product-gallery").dataset.productCategory;

  relatedProducts.innerHTML = data
    .map((e) => {
      if (e.category == productCategory) {
        return `
      <article class="related-card" data-id=${e.id}>

      <a class="related-image">
        <img
          src=${e.image}
          alt="product-image"
          loading="lazy"
        />
        <button
          class="related-wishlist"
          type="button"
          aria-label="Add Polo with Contrast Trims to wishlist"
        >♡</button>

        <span class="quick-view">Explore Product <span>↗</span></span>
      </a>

      <div class="related-info">
        <a href="#" class="related-name">
          ${e.title}
        </a>

        <div class="related-rating">
          <span class="stars" aria-label="4 out of 5 stars">${createStars(e.rating.rate)}<span class="empty-star">★</span></span>
        </div>

        <div class="related-price">
          <span class="current-price">$${e.price}</span>
          <del>$${(e.price + (e.price * 10) / 100).toFixed(2)}</del>
          <span class="discount-badge">-10%</span>
        </div>
      </div>

    </article>
      `;
      }
    })
    .join("");

  relatedProductsClick();
  cartCheck()
}

renderProduct();

let plusBtn = document.querySelector(".plus-btn");
let minusBtn = document.querySelector(".minus-btn");

let qty = 1;
plusBtn.addEventListener("click", function () {
  if (qty < 25) {
    qty++;
  } else {
    showToast(`Max Qty ${qty} Allowed`);
  }
  document.querySelector("#quantity").value = qty;
});

minusBtn.addEventListener("click", function () {
  if (qty > 1) {
    qty--;
  }
  document.querySelector("#quantity").value = qty;
});

function relatedProductsClick() {
  let quickView = document.querySelectorAll(".quick-view");

  quickView.forEach((e) => {
    e.addEventListener("click", function () {
      let productId = e.closest(".related-card").dataset.id;
      window.location.href = `./product-details.html?id=${encodeURIComponent(productId)}`;
    });
  });

  let wishlistBtns = document.querySelectorAll(".related-wishlist");
  let savedWishlist = JSON.parse(localStorage.getItem("wishlist"));

  wishlistBtns.forEach((e) => {
    if (savedWishlist) {
      if (savedWishlist.includes(e.closest(".related-card").dataset.id)) {
        e.classList.add("isActive");
      }
    }

    e.addEventListener("click", function () {
      let getClass = e.className;

      if (getClass.includes("isActive")) {
        let productId = e.closest(".related-card").dataset.id;
        let currentData = JSON.parse(localStorage.getItem("wishlist")) || [];

        let index = currentData.indexOf(productId);

        if (currentData.includes(productId)) {
          currentData.splice(index, 1);
          e.classList.remove("isActive");
          localStorage.setItem("wishlist", JSON.stringify(currentData));
        }
      } else {
        let currentData = JSON.parse(localStorage.getItem("wishlist")) || [];
        currentData.push(e.closest(".related-card").dataset.id);
        e.classList.add("isActive");
        localStorage.setItem("wishlist", JSON.stringify(currentData));
      }
    });
  });
}

let cartBtn = document.querySelector(".add-to-cart");


cartBtn.addEventListener("click", function () {
  let quickCart = JSON.parse(localStorage.getItem("quickCart")) || [];
  let productId = cartBtn.closest(".product-page").dataset.id;
  let productQty = cartBtn.closest(".product-info").querySelector("#quantity").value;

  let cartItems = JSON.parse(localStorage.getItem("quickCart")) || [];

    let matched = quickCart.some(e => e.id === productId)

    if (matched) {
    
      let index = quickCart.findIndex(e => e.id === productId)

      if (index !== -1) {
         cartItems.splice(index, 1)
      }
        localStorage.setItem("quickCart", JSON.stringify(cartItems));
      showToast("Remove from Cart", "Product Remove successfully!");
      cartBtn.innerHTML = ` <span>Add to cart</span>
          <span class="cart-plus">
            <i class="fa-solid fa-plus"></i>
          </span>`
    } else {
      cartItems.push({
        id: productId,
        qty: productQty,
      });
      
      localStorage.setItem("quickCart", JSON.stringify(cartItems));
      showToast("Added to Cart", "Product added successfully!");
      cartBtn.innerHTML = ` <span>Remove from cart</span>
          <span class="cart-minus">
          <i class="fa-solid fa-minus"></i>
          </span>`
    }
});


function cartCheck() {
  
  let cartItems = JSON.parse(localStorage.getItem("quickCart")) || [];
  
  let matched = cartItems.some(e => e.id === productId)
  
  if (matched) {
     cartBtn.innerHTML = ` <span>Remove from cart</span>
          <span class="cart-minus">
          <i class="fa-solid fa-minus"></i>
          </span>`
  }
}
