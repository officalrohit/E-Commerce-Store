let storedData = JSON.parse(localStorage.getItem("search-items"));

let productGrid = document.querySelector(".products-grid");
let showingCount = document.querySelector("#visible-count");

const htmlContent = storedData
  .map((e) => {
    showingCount.innerHTML = storedData.length;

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

    return `
       <article class="product-card" data-product-id=${e.id}>

                        <div class="product-image-wrap">
                            <a href="/pages/product-details.html?id=${e.id}" class="product-image-link">
                                <img
                                    src=${e.image}
                                    alt="product-image"
                                    class="product-image"
                                    loading="lazy"
                                >
                            </a>


                            <button class="wishlist-btn" type="button" aria-label="Add to wishlist" data-product-id=${e.id}>
                                <i class="fa-regular fa-heart"></i>
                            </button>

                            <a href="/pages/product-details.html?id=${e.id}">   
                            <button class="quick-view-btn" type="button" data-product-id=${e.id}>
                            Quick View
                            </button>
                            </a>
                        </div>

                        <div class="product-info">
                            <p class="product-category">${e.category}</p>

                            <h3>
                                <a href="/pages/product-details.html?id=${e.id}">
                                    ${e.title}
                                </a>
                            </h3>

                            <div class="product-rating">
                                <span class="stars">${createStars(e.rating.rate)}</span>
                                <span class="rating-count">(${e.rating.count})</span>
                            </div>

                            <div class="product-price">
                                <span class="current-price">$${e.price}</span>
                                <span class="old-price">$${((e.price * 10) / 100 + e.price).toFixed(2)}</span>
                                <span class="discount">10% OFF</span>
                            </div>
                        </div>
                    </article>
  `;
  })
  .join("");
productGrid.innerHTML = htmlContent;

if (showingCount.innerHTML == 0) {
  document.querySelector(".empty-state").hidden = false;
}
