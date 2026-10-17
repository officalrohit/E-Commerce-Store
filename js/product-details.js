import { productData } from "./api.js";
import { showToast } from "./toast.js";


const urlParams = new URLSearchParams(
  window.location.search
);

const productId = urlParams.get("id");

async function renderProduct() {
  let data = await productData()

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


  data.map(e => {
    if (productId == e.id) {
      let currentPage = document.querySelector('.current-page').textContent = `${e.title}`
      let productImage = document.querySelector('.product-image').src = `${e.image}`
      let productName = document.querySelector('.product-heading h1').textContent = `${e.title}`
      let description = document.querySelector('.product-description').textContent = `${e.description}`
      let currentPrice = document.querySelector('.current-price').textContent = `$${e.price}`
      let mrpPrice = document.querySelector('.product-price del').textContent = `$${(e.price + (e.price * 10) / 100).toFixed(2)}`
      let discount = document.querySelector('.discount-badge').textContent = `10% OFF`;
      let rating = document.querySelector('.rating-stars span').innerHTML = `${createStars(e.rating.rate)}`
    }
  })

}

renderProduct()

let plusBtn = document.querySelector('.plus-btn')
let minusBtn = document.querySelector('.minus-btn')

let qty = 1
plusBtn.addEventListener('click', function () {
  if (qty < 25) {
    qty++
  }else {
    showToast(`Max Qty ${qty} Allowed`)
  }
  document.querySelector('#quantity').value = qty
})

minusBtn.addEventListener('click', function () {
  if (qty > 1) {
    qty--
  }
  document.querySelector('#quantity').value = qty
})