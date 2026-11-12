import { productData } from "./api.js";

async function render() {
  let data = await productData()

  let content = data.map(e => {
    return `
            
    `
  }).join('')


}

render()