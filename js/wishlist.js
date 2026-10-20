import { productData } from "./api.js";
import { showToast } from "./toast.js";

let storedWishlist = JSON.parse(localStorage.getItem("wishlist"));
let wishlistGrid = document.querySelector(".wishlist-grid");

async function render() {
  let data = await productData();
  document.querySelector('.saved-count').innerHTML = `${storedWishlist.length} items saved`
  const htmlContent = storedWishlist
    .map((item) => {
      let match = data.find((e) => e.id == item);

      if (match) {
        return `
        <article class="wishlist-card" data-id =${match.id}>
        <div class="product-image">
          <img src=${match.image}
            alt="product-image">

          <button class="remove-btn" type="button"
            aria-label="Remove headphones from wishlist">
            <i class="fa-solid fa-xmark"></i>
          </button>
        </div>

        <div class="product-details">
          <h2>${match.title}</h2>

          <div class="price-row">
            <span class="current-price">$${match.price}</span>
            <del>$${(match.price + (match.price * 10) / 100).toFixed(2)}</del>
          </div>

          <button class="add-cart-btn" type="button">
            Add to Cart
          </button>
        </div>

      </article>
        `;
      }
      return "";
    })
    .join("");

  wishlistGrid.innerHTML = htmlContent;

  openProductDetail()
  removeFromWishlist()
  addToCart()
}

render();

function openProductDetail() {
  let products = document.querySelectorAll('.product-image img')

  products.forEach(e => {
    e.addEventListener('click', function () {
      event.preventDefault();
      let productId = e.closest('.wishlist-card').dataset.id

       window.location.href = `./product-details.html?id=${encodeURIComponent(productId)}`;
    })
  })
}

function removeFromWishlist() {
  let removeBtns = document.querySelectorAll('.remove-btn')

  removeBtns.forEach(e => {
    e.addEventListener('click', function () {
      let productId = e.closest('.wishlist-card').dataset.id
        let currentData = JSON.parse(localStorage.getItem('wishlist')) || [];

        let index = currentData.indexOf(productId);

        if (currentData.includes(productId  )) {
          currentData.splice(index, 1);
          e.classList.remove('isActive')
          localStorage.setItem("wishlist", JSON.stringify(currentData));
          window.location.reload();
        }
    })
  })
}


function addToCart() { 
  let allCartBtns = document.querySelectorAll('.add-cart-btn')
  let quickCart = JSON.parse(localStorage.getItem("quickCart")) || [];

  allCartBtns.forEach(e => {
    e.addEventListener('click', function () {
      let productId = e.closest('.wishlist-card').dataset.id

       let index = quickCart.indexOf(productId);
        if (index === -1) {
          quickCart.push(productId);
          localStorage.setItem("quickCart", JSON.stringify(quickCart));
          showToast("Added to Cart", "Product added successfully!");
        } else {
          quickCart.splice(index, 1);
          localStorage.setItem("quickCart", JSON.stringify(quickCart));
          showToast("Remove from Cart", "Product Remove successfully!");
        }
      
      
    })
  })
}