const apiUrl = "https://fakestoreapi.com/products";

const productData = async () => {
  try {
    const response = await fetch(apiUrl);

    if (!response.ok) {
      throw new Error(`HTTP error! Status: ${response.status}`);
    }
     return await response.json();
  } catch (error) {
    console.error("Fetch error", error.message);
  }
}

export {productData}