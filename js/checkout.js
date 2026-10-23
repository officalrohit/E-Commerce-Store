import { productData } from "./api.js";

let storedCart = JSON.parse(localStorage.getItem("quickCart"));
let cartItems = document.querySelector(".cart-items");

async function render() {
  let data = await productData();

  document.querySelector(".item-count").innerHTML = `(${storedCart.length})`;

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

            <span class="product-price">$<span>${match.price}</span></span>
          </article>
        `;
      }
      return "";
    })
    .join("");

  cartItems.innerHTML = htmlContent;

  priceSummary();
}

render();

function priceSummary() {
  let allProductPrice = document.querySelectorAll(".product-price span");
  let itemPrices = [];
  let subTotal = 0;

  allProductPrice.forEach((e) => itemPrices.push(e.innerHTML));

  itemPrices.map((e) => {
    subTotal += Number(e);
  });

  let total = subTotal + (subTotal * 5) / 100;
  document.querySelector(".subtotal-amt").innerHTML = "$" + total.toFixed(2);
  document.querySelector("#orderTotal").innerHTML = "$" + total.toFixed(2);

  let expressOption = document.querySelector(".express-option");

  expressOption.addEventListener("click", function (evnt) {
    if (evnt.target.checked) {
      document.querySelector(".subtotal-amt").innerHTML =
        "$" + (total + 10).toFixed(2);
      document.querySelector("#orderTotal").innerHTML =
        "$" + (total + 10).toFixed(2);
      document.querySelector("#shippingPrice").innerHTML = "$" + 10;
    }
  });

  document.querySelector(".standard-option").addEventListener("click", function (evnt) {
      if (evnt.target.checked) {
        document.querySelector(".subtotal-amt").innerHTML =
          "$" + total.toFixed(2);
        document.querySelector("#orderTotal").innerHTML =
          "$" + total.toFixed(2);
        document.querySelector("#shippingPrice").innerHTML = "Free";
      }
    });
}
