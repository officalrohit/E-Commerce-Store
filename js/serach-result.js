import { productData } from "./api.js";
const navbar = document.querySelector("main-navbar");

let searchBtn = navbar.shadowRoot.querySelector('.search-btn')


searchBtn.addEventListener('click', function () {

  
    window.location.href = `./pages/search.html`;
})

let searchInput = navbar.shadowRoot.querySelector('.search-input')

searchInput.addEventListener('input', function (event) {
  let searchText = event.target.value
  
  console.log(searchText);

  async function render() {
    let data = await productData()

     const result = data.filter((e) => {
      return e.title.toLowerCase().includes(searchText.toLowerCase());
    });
    
    console.log(result);

    localStorage.setItem('search-items', JSON.stringify(result))
    
    
    
  }
  render()
})