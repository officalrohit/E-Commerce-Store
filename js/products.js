import { productData } from "./api.js";

let catalogProductGrid = document.querySelector('.catalog-product-grid')
let storedCart = JSON.parse(localStorage.getItem('quickCart'))
document.querySelector('main-navbar').shadowRoot.querySelector(".cart-count").innerHTML = storedCart.length;

async function render() {
  let data = await productData()

  catalogProductGrid.innerHTML = data.map(e => {
    return `
              <article class="catalog-product" data-id=${e.id}>
            <a href="product-details.html?id=${e.id}" class="catalog-product-image">
              <img src=${e.image}
                alt="product-image" loading="lazy">

              <span class="catalog-quick-view">Quick View <i class="fa-solid fa-arrow-right"></i></span>
            </a>

            <div class="catalog-product-info">
              <span class="product-category">${e.category}</span>
              <a href="product-details.html?id=${e.id}" class="catalog-product-name">
                ${e.title}
              </a>
              <span class="catalog-product-price">$${e.price}</span>
            </div>
          </article>
    `
  }).join('')
}

render()