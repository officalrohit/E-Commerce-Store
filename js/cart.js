import { productData } from "./api.js";
import { showToast } from "./toast.js";

let storedCart = JSON.parse(localStorage.getItem("quickCart"));
let cartList = document.querySelector(".cart-list");

document.querySelector('main-navbar').shadowRoot.querySelector(".cart-count").innerHTML = storedCart.length;
document.querySelector('.cart-count').innerHTML = storedCart.length
document.querySelector('.total-items').innerHTML = storedCart.length + ' items'

async function render() {
  let data = await productData();
  
  const htmlContent = storedCart
    .map((item) => {
      let match = data.find((e) => e.id == item.id);
      
      if (match) {
        return `
            <article class="cart-item" data-id=${match.id}>
                    <label class="select-product">
                        <input type="checkbox">
                        <span class="custom-check">
                            <i class="fa-solid fa-check"></i>
                        </span>
                    </label>

                    <div class="product-image">
                        <img src=${match.image}>
                    </div>

                    <div class="product-info">
                        <h2>${match.title}</h2>

                        <div class="product-options">
                            <label>Color:
                                <select aria-label="Select color">
                                    <option>Sage/Lemon</option>
                                    <option>Black</option>
                                    <option>White</option>
                                </select>
                            </label>

                            <label>Size:
                                <select aria-label="Select size">
                                    <option>US MEN6</option>
                                    <option>US MEN7</option>
                                    <option>US MEN8</option>
                                    <option>US MEN9</option>
                                </select>
                            </label>
                        </div>
                    </div>

                    <div class="item-actions">
                    <span>
                    $<strong class="item-price" data-price=${match.price}>${match.price * item.qty}</strong>
                    </span>

                        <div class="action-controls">
                            <button class="icon-btn remove-item" aria-label="Remove item">
                                <i class="fa-regular fa-trash-can"></i>
                            </button>

                            <div class="quantity-control">
                                <button class="minus-btn" aria-label="Decrease quantity">−</button>
                                <span class="quantity">${item.qty}</span>
                                <button class="plus-btn" aria-label="Increase quantity">+</button>
                            </div>
                        </div>
                    </div>
                </article>
        `;
      }
      return "";
    })
    .join("");

  cartList.innerHTML = htmlContent;
  qtyControl();
  summary();
  removeItem();
}
render();

function qtyControl() {
  let plusBtn = document.querySelectorAll(".plus-btn");
  let minusBtn = document.querySelectorAll(".minus-btn");

  plusBtn.forEach((e) => {
    let qty = e.previousElementSibling.innerHTML;
    let productId = e.closest('.cart-item').dataset.id
    const price = e.closest(".item-actions").querySelector(".item-price").dataset.price;

    e.addEventListener("click", function () {
      if (qty < 25) {
        qty++;
      } else {
        showToast(`Max Qty ${qty} Allowed`);
      }
      e.closest(".item-actions").querySelector(".item-price").innerHTML = price * qty;
      e.previousElementSibling.innerHTML = qty;

      summary();
      updateStoredData(productId, qty)
    });
  });



  minusBtn.forEach((e) => {
    const price = e.closest(".item-actions").querySelector(".item-price").innerHTML;
    e.addEventListener("click", function () {
       let productId = e.closest('.cart-item').dataset.id
      let qty = e.nextElementSibling.innerHTML;

      if (qty > 1) {
        qty--;
      }
      e.closest(".item-actions").querySelector(".item-price").innerHTML = price * qty;
      e.nextElementSibling.innerHTML = qty;
      summary();
      updateStoredData(productId, qty)
    });
  });

    function updateStoredData (id, qty) {
      let currentCartData = JSON.parse(localStorage.getItem('quickCart')) || []

      let index = currentCartData.findIndex(e => e.id === id)
       if (index !== -1) {
        currentCartData[index].qty = qty
        localStorage.setItem('quickCart', JSON.stringify(currentCartData))
       }
      
  }
}

function summary() {
  let allProductPrice = document.querySelectorAll(".item-price");
  let itemPrices = [];
  let subTotal = 0;

  allProductPrice.forEach((e) => itemPrices.push(e.innerHTML));

  itemPrices.map((e) => {
    subTotal += Number(e);
  });
  document.querySelector(".subtotal").innerHTML = "$" + (subTotal).toFixed(2);

  let estDelivery = Number(((subTotal * 1) / 100).toFixed(2));
  let taxes = Number((((subTotal + estDelivery) * 5) / 100).toFixed(2));

  document.querySelector(".delivery").innerHTML = "$" + estDelivery;
  document.querySelector(".tax-row strong").innerHTML = "$" + taxes;
  document.querySelector(".grand-total").innerHTML =
    "$" + (subTotal + estDelivery + taxes).toFixed(2);
}

let deleteAll = document.querySelector(".delete-all-btn");

deleteAll.addEventListener("click", function () {
  localStorage.setItem("quickCart", JSON.stringify([]));
  window.location.reload();
});

function removeItem() {
  let removeBtns = document.querySelectorAll(".remove-item");

  removeBtns.forEach((e) => {
    e.addEventListener("click", function () {
      let productId = e.closest(".cart-item").dataset.id;

      let currentData = JSON.parse(localStorage.getItem("quickCart")) || [];
      let index = currentData.findIndex(e=> e.id === productId);

       if (index !== -1) {
        currentData.splice(index, 1);
        localStorage.setItem("quickCart", JSON.stringify(currentData));
        window.location.reload();
       }
    });
  });
}

let checkoutBtn = document.querySelector('.checkout-btn')

checkoutBtn.addEventListener('click', function () {
   window.location.href = `/pages/checkout.html`;
})