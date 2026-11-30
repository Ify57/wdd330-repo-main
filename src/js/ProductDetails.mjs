// import { getLocalStorage, setLocalStorage } from "./utils.mjs";

// export default class ProductDetails {
//   constructor(productId, dataSource) {
//     this.productId = productId;
//     this.product = {};
//     this.dataSource = dataSource;
//   }

//   async init() {
//     this.product = await this.dataSource.findProductById(this.productId);

//     if (!this.product) {
//       document.getElementById("product").textContent = "Product not found.";
//       return;
//     }

//     this.renderProductDetails();

//     document
//       .getElementById("addToCart")
//       .addEventListener("click", this.addProductToCart.bind(this));
//   }

//   addProductToCart() {
//     const cart = getLocalStorage("so-cart") || [];

//     cart.push(this.product);

//     setLocalStorage("so-cart", cart);

//     alert("Product successfully added to cart!");
//   }

//   renderProductDetails() {
//     const productElement = document.getElementById("product");

//     const color = this.product.Colors?.[0]?.ColorName || "";

//     productElement.innerHTML = `
//       <h3>${this.product.Brand.Name}</h3>
//       <h2 class="divider">${this.product.NameWithoutBrand}</h2>

//       <img
//         class="divider"
//         src="${this.product.Images.PrimaryLarge}"
//         alt="${this.product.Name}"
//       />

//       <p class="product-card__price">
//         $${Number(this.product.FinalPrice).toFixed(2)}
//       </p>

//       <p class="product__color">${color}</p>

//       <p class="product__description">
//         ${this.product.DescriptionHtmlSimple}
//       </p>

//       <div class="product-detail__add">
//         <button id="addToCart" data-id="${this.product.Id}">
//           Add to Cart
//         </button>
//       </div>
//     `;
//   }
// }

import { getLocalStorage, setLocalStorage } from "./utils.mjs";

export default class ProductDetails {
  constructor(productId, dataSource) {
    this.productId = productId;
    this.product = {};
    this.dataSource = dataSource;
  }

  async init() {
    this.product = await this.dataSource.findProductById(this.productId);

    if (!this.product) {
      document.getElementById("product").textContent = "Product not found.";
      return;
    }
    this.renderProductDetails();
    document
      .getElementById("addToCart")
      .addEventListener("click", this.addProductToCart.bind(this));
  }
  addProductToCart() {
    const cart = getLocalStorage("so-cart") || [];
    cart.push(this.product);
    setLocalStorage("so-cart", cart);
    alert("Product successfully added to cart!");
  }
  renderProductDetails() {
    const productElement = document.getElementById("product");
    const color = this.product.Colors?.[0]?.ColorName || "";

    const finalPrice = Number(this.product.FinalPrice);

    // Get the original product price.
    const originalPrice = Number(
      this.product.SuggestedRetailPrice ??
        this.product.OriginalPrice ??
        this.product.RegularPrice ??
        this.product.MSRP ??
        this.product.ListPrice ??
        this.product.Price,
    );

    // Check whether the product has a discount.
    const hasDiscount =
      Number.isFinite(originalPrice) &&
      Number.isFinite(finalPrice) &&
      originalPrice > 0 &&
      originalPrice > finalPrice;

    // Calculate the discount.
    const discountAmount = hasDiscount
      ? originalPrice - finalPrice
      : 0;

    const discountPercent = hasDiscount
      ? Math.round((discountAmount / originalPrice) * 100)
      : 0;

    productElement.innerHTML = `
      <h3>${this.product.Brand?.Name || ""}</h3>

      <h2 class="divider">
        ${this.product.NameWithoutBrand || this.product.Name || ""}
      </h2>

      <img
        class="divider"
        src="${this.product.Images?.PrimaryLarge || ""}"
        alt="${this.product.Name || "Product image"}"
      />
      <div class="product__pricing">

        <p class="product-card__price">
          ${
            hasDiscount
              ? `
                <span class="product__original-price">
                  $${originalPrice.toFixed(2)}
                </span>
              `
              : ""
          }
          <span class="product__current-price">
            $${finalPrice.toFixed(2)}
          </span>

        </p>
        ${
          hasDiscount
            ? `
              <span class="product__discount-flag">
                ${discountPercent}% OFF
              </span>

              <p class="product__savings">
                You save $${discountAmount.toFixed(2)}
              </p>
            `
            : ""
        }</div>

      <p class="product__color">${color}</p>

      <p class="product__description">
        ${this.product.DescriptionHtmlSimple || ""}
      </p>

      <div class="product-detail__add">
        <button id="addToCart" data-id="${this.product.Id}">
          Add to Cart
        </button>
      </div>
    `;
  }
}
