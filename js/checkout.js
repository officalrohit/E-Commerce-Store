import { productData } from "./api.js";

let storedCart = JSON.parse(localStorage.getItem("quickCart"));
let cartItems = document.querySelector('.cart-items')

async function render() {
  let data = await productData();

  const htmlContent = storedCart
    .map((item) => {
      let match = data.find((e) => e.id == item);

      if (match) {
        return `
            <article class="cart-item" dataset=${match.id}>
            <div class="product-image">
              <img
                src=${match.image}
                alt="Top coat"
              >
            </div>

            <div class="product-info">
              <span class="product-category">NEW COLLECTION</span>
              <h3>Top Coat Amon</h3>
              <p>Size: M</p>
              <p>Color: Black</p>
              <p>Quantity: 1</p>
            </div>

            <span class="product-price">$${match.price}</span>
          </article>
        `;
      }
      return "";
    })
    .join("");

  cartItems.innerHTML = htmlContent;
}

render()