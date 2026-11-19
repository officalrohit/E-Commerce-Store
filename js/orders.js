import { productData } from "./api.js";


let orders = JSON.parse(localStorage.getItem('permanent_order')) || []
let orderList = document.querySelector('.orders-list')
let orderCount = document.querySelector('#orders-count').innerHTML = orders.length

const now = new Date();
const today = new Date().toDateString();

const fourthOfMonth = new Date();
fourthOfMonth.setDate(now.getDate() + 4);

async function render() {
  let data = await productData();

    const htmlContent = orders.map((item) => {
      let match = data.find((e) => e.id == item.id);

      if (match) {
        return `
             <article class="order-card">

                    <!-- Order Top -->
                    <div class="order-top">

                        <div class="order-info">

                            <div class="order-id">
                                <span>Order ID</span>
                                <strong>#OLV-20261119-00${item.id}</strong>
                            </div>

                            <div class="order-date">
                                <span>Placed on</span>
                                <strong>${today}</strong>
                            </div>

                        </div>

                        <span class="order-status processing">
                            <i class="fa-solid fa-circle-check"></i>
                            Processing
                        </span>

                    </div>


                    <!-- Order Body -->
                    <div class="order-body">

                        <!-- Product -->
                        <div class="order-product">

                            <div class="product-image">

                                <img
                                    src=${match.image}
                                    alt="Product"
                                >

                            </div>

                            <div class="product-details">

                                <h2>
                                    ${match.title}
                                </h2>

                                <div class="product-meta">
                                    <span>Color: Black</span>
                                    <span>Size: M</span>
                                    <span>Qty: ${item.qty}</span>
                                </div>

                                <strong class="product-price">
                                    $${match.price}
                                </strong>

                            </div>

                        </div>


                        <!-- Order Summary -->
                        <div class="order-summary">

                            <div>
                                <span>Total Amount</span>
                                <strong>$${item.qty * match.price}</strong>
                            </div>

                            <div>
                                <span>Payment</span>
                                <strong class="payment-success">
                                    Paid
                                </strong>
                            </div>

                        </div>

                    </div>


                    <!-- Order Footer -->
                    <div class="order-footer">

                        <span class="delivery-message">
                            <i class="fa-solid fa-truck"></i>
                            Delivered on ${fourthOfMonth.toDateString()}
                        </span>

                        <div class="order-actions">

                            <button class="secondary-btn view-order-btn">
                                View Details
                            </button>

                            <button class="primary-btn track-order-btn">
                                Track Order
                                <i class="fa-solid fa-arrow-right"></i>
                            </button>

                        </div>

                    </div>

                </article>
        `
      }
    }).join('')

    orderList.innerHTML = htmlContent

}

if (orders.length > 0) {
  render()
}else{
  document.querySelector('.empty-orders').style = 'display: flex'
  console.log();
  
}