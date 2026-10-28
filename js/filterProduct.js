import { productData } from "./api.js";

async function render() {
  let data = await productData()

  let content = data.map(e => {
    return `
            <!-- Category -->
            <details class="filter-group category-group" open>
              <summary>
                Category <i class="fa-solid fa-chevron-down"></i>
              </summary>

              <div class="filter-content">
                <details class="sub-filter" open>
                  <summary>
                    Man Fashion
                    <i class="fa-solid fa-chevron-down"></i>
                  </summary>

                  <div class="filter-options">
                    <label class="filter-option">
                      <span class="option-label">
                        <input
                          type="checkbox"
                          name="category"
                          value="mens-shackets"
                        />
                        <span>Men's Shackets</span>
                      </span>
                      <span class="option-count">140</span>
                    </label>
                  </div>
                </details>

                <details class="sub-filter">
                  <summary>
                    Woman Fashion
                    <i class="fa-solid fa-chevron-down"></i>
                  </summary>

                  <div class="filter-options">
                    <label class="filter-option">
                      <span class="option-label">
                        <input
                          type="checkbox"
                          name="category"
                          value="women-tops"
                        />
                        <span>Tops & Shirts</span>
                      </span>
                      <span class="option-count">85</span>
                    </label>
                  </div>
                </details>

                <details class="sub-filter">
                  <summary>
                    New In
                    <i class="fa-solid fa-chevron-down"></i>
                  </summary>

                  <div class="filter-options">
                    <label class="filter-option">
                      <span class="option-label">
                        <input type="checkbox" name="collection" value="new" />
                        <span>New Arrivals</span>
                      </span>
                      <span class="option-count">24</span>
                    </label>
                  </div>
                </details>

                <details class="sub-filter">
                  <summary>
                    Collections
                    <i class="fa-solid fa-chevron-down"></i>
                  </summary>

                  <div class="filter-options">
                    <label class="filter-option">
                      <span class="option-label">
                        <input
                          type="checkbox"
                          name="collection"
                          value="casual"
                        />
                        <span>Casual Wear</span>
                      </span>
                      <span class="option-count">52</span>
                    </label>

                    <label class="filter-option">
                      <span class="option-label">
                        <input
                          type="checkbox"
                          name="collection"
                          value="premium"
                        />
                        <span>Premium Collection</span>
                      </span>
                      <span class="option-count">18</span>
                    </label>
                  </div>
                </details>
              </div>
            </details>

            <!-- Price -->
            <details class="filter-group price-group" open>
              <summary>Price <i class="fa-solid fa-chevron-down"></i></summary>

              <div class="filter-content price-content">
                <div class="price-track">
                  <span class="price-track-fill"></span>
                  <span class="price-handle handle-left"></span>
                  <span class="price-handle handle-right"></span>
                </div>

                <div class="price-values">
                  <span>Range:</span>
                  <strong>$100 - $500</strong>
                </div>

                <div class="price-inputs">
                  <label>
                    <span>Min price</span>
                    <input type="number" name="min-price" value="100" min="0" />
                  </label>

                  <label>
                    <span>Max price</span>
                    <input type="number" name="max-price" value="500" min="0" />
                  </label>
                </div>
              </div>
            </details>

            <!-- Size -->
            <details class="filter-group">
              <summary>Size <i class="fa-solid fa-chevron-down"></i></summary>

              <div class="filter-content">
                <div class="size-options">
                  <label
                    ><input type="checkbox" name="size" value="S" /><span
                      >S</span
                    ></label
                  >
                  <label
                    ><input type="checkbox" name="size" value="M" /><span
                      >M</span
                    ></label
                  >
                  <label
                    ><input type="checkbox" name="size" value="L" /><span
                      >L</span
                    ></label
                  >
                  <label
                    ><input type="checkbox" name="size" value="XL" /><span
                      >XL</span
                    ></label
                  >
                  <label
                    ><input
                      type="checkbox"
                      name="size"
                      value="XXL"
                      checked
                    /><span>XXL</span></label
                  >
                </div>
              </div>
            </details>

            <!-- Color -->
            <details class="filter-group">
              <summary>Color <i class="fa-solid fa-chevron-down"></i></summary>

              <div class="filter-content">
                <div class="color-options">
                  <label title="Black">
                    <input type="checkbox" name="color" value="black" />
                    <span class="color-dot black"></span>
                  </label>

                  <label title="White">
                    <input type="checkbox" name="color" value="white" />
                    <span class="color-dot white"></span>
                  </label>

                  <label title="Beige">
                    <input type="checkbox" name="color" value="beige" />
                    <span class="color-dot beige"></span>
                  </label>

                  <label title="Brown">
                    <input type="checkbox" name="color" value="brown" />
                    <span class="color-dot brown"></span>
                  </label>

                  <label title="Navy">
                    <input type="checkbox" name="color" value="navy" />
                    <span class="color-dot navy"></span>
                  </label>
                </div>
              </div>
            </details>

            <!-- Rating -->
            <details class="filter-group">
              <summary>
                Customer Rating <i class="fa-solid fa-chevron-down"></i>
              </summary>

              <div class="filter-content rating-options">
                <label>
                  <input type="radio" name="rating" value="4" />
                  <span class="rating-stars">★★★★☆</span>
                  <span>& up</span>
                </label>

                <label>
                  <input type="radio" name="rating" value="3" />
                  <span class="rating-stars">★★★☆☆</span>
                  <span>& up</span>
                </label>
              </div>
            </details>

            <div class="filter-actions">
              <button class="clear-filters" type="reset">Clear All</button>
              <button class="apply-filters" type="button">Apply Filters</button>
            </div>
    `
  }).join('')

  document.querySelector('.filter-form').innerHTML = content

}

render()