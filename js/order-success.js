import { productData } from "./api.js";
const urlParams = new URLSearchParams(window.location.search);

const orderId = urlParams.get("id");

document.querySelector('#order-id').innerHTML = orderId

let orders = JSON.parse(localStorage.getItem('order'))
let orderItems = document.querySelector('.order-items')

async function render() {
  let data = await productData();

    const htmlContent = orders.map((item) => {
      let match = data.find((e) => e.id == item.id);

      if (match) {
        return `
          <div class="order-item">

                        <div class="product-image">
                            <img
                                src=${match.image}
                                alt="Half Sleeve 100% Cotton Shirt"
                            >
                        </div>

                        <div class="product-info">
                            <h3>
                                ${match.title}
                            </h3>

                            <p>For Women</p>
                        </div>

                        <div class="product-price">
                            $
                            <span>${match.price * item.qty}</span>
                        </div>

                    </div>
        `
      }
    }).join('')

orderItems.innerHTML = htmlContent

let allProductsPrice = document.querySelectorAll('.product-price span')
let total = 0

allProductsPrice.forEach(e => {
   total += Number(e.innerHTML)

  document.querySelector('#order-total').innerHTML = '$' + (total).toFixed(2);
  
})
}

render()