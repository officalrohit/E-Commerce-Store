import { productData } from "./api.js";

let storedCart = JSON.parse(localStorage.getItem("order"));
let cartItems = document.querySelector(".cart-items");

async function render() {
  let data = await productData();

  document.querySelector(".item-count").innerHTML = `(${storedCart.length})`;

  const htmlContent = storedCart
    .map((item) => {
      let match = data.find((e) => e.id == item.id);
      
      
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
              <h3>${match.title}</h3>
              <p>Quantity: ${item.qty}</p>
            </div>

            <span class="product-price">$<span>${item.price}</span></span>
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
      document.querySelector(".subtotal-amt").innerHTML = "$" + (total + 10).toFixed(2);
      document.querySelector("#orderTotal").innerHTML = "$" + (total + 10).toFixed(2);
      document.querySelector("#shippingPrice").innerHTML = "$" + 10;
    }
  });

  document.querySelector(".standard-option").addEventListener("click", function (evnt) {
      if (evnt.target.checked) {
        document.querySelector(".subtotal-amt").innerHTML = "$" + total.toFixed(2);
        document.querySelector("#orderTotal").innerHTML = "$" + total.toFixed(2);
        document.querySelector("#shippingPrice").innerHTML = "Free";
      }
    });

    let couponCode = document.querySelector('#couponCode')
    let applyBtn = document.querySelector('.applyBtn')

    let promoCodes = ['first']

    applyBtn.addEventListener('click', function (e) {
      e.preventDefault()

      promoCodes.map(e => {

        if (e == couponCode.value) {
          document.querySelector('#discountPrice').innerHTML = `-$ <span>10.00</span>`
          let discount = document.querySelector('#discountPrice span').innerHTML
          document.querySelector('#orderTotal').innerHTML = "$" + (total - discount).toFixed(2)
        }
        
      })
    })
}


let placeOrderBtn = document.querySelector('.place-order-btn')
const checkoutForm = document.querySelector("#checkoutForm");


checkoutForm.addEventListener("submit", (e) => {
    e.preventDefault();

const formData = new FormData(checkoutForm)

const customer = {
  firstName: formData.get('firstName'),
  lastName: formData.get("lastName"),
  phone: formData.get("phone"),
  email: formData.get("email"),
  country: formData.get("country"),
  city: formData.get("city"),
  address: formData.get("address"),
  pincode: formData.get("pincode")  
}

let orderId = 'olv'+ Math.floor( Math.random() * 1000 + 1)

sessionStorage.setItem("checkoutCustomer", JSON.stringify(customer))
window.location.href = `./order-success.html?id=${encodeURIComponent(orderId)}`;

});
