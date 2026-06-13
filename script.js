// ===============================
// DOM Elements
// ===============================

const section = document.querySelector("section");
const cartScreen = document.querySelector(".cart-screen");
const homeBtn = document.querySelector("#home");
const cartBtn = document.querySelector("#cart");
const cartIcon =
  document.querySelector("#cart-icon");

const profileIcon =
  document.querySelector("#profile-icon");

const token = localStorage.getItem("token");
const user = JSON.parse(
  localStorage.getItem("user")
);

console.log(token);
console.log(user);
// ===============================
// State
// ===============================

let productsData = [];
let cartsData = [];

// ===============================
// Fetch Products From Backend
// ===============================

async function getProducts() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/products"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch products");
    }

    productsData = await response.json();

    renderProducts();
  } catch (error) {
    console.error("Products Error:", error);

    section.innerHTML = `
      <h2>Unable to load products</h2>
    `;
  }
}

// ===============================
// Fetch Cart Items From Backend
// ===============================

async function getCartItems() {
  try {
    const response = await fetch(
      "http://localhost:5000/api/cart"
    );

    if (!response.ok) {
      throw new Error("Failed to fetch cart items");
    }

    cartsData = await response.json();

    renderCartsUi();
  } catch (error) {
    console.error("Cart Error:", error);
  }
}

// ===============================
// Render Products
// ===============================

function renderProducts() {
  let productsHTML = "";

  productsData.forEach((product, index) => {
    productsHTML += `
      <div class="product-card">

        <div class="img">
          <img
            src="${product.imageurls[0]}"
            alt="${product.productname}"
          />
        </div>

        <div class="content">
          <h3>Name: <span>${product.productname}</span></h3>
          <h3>Category: <span>${product.category}</span></h3>
          <h3>Price: <span>$${product.price}</span></h3>
        </div>

        <div class="btns">
          <button
            class="add-to-cart-btn"
            data-index="${index}">
            Add To Cart
          </button>
        </div>

      </div>
    `;
  });

  section.innerHTML = productsHTML;
}

// ===============================
// Render Cart
// ===============================

function renderCartsUi() {
  if (cartsData.length === 0) {
    cartScreen.innerHTML = `
      <h2 style="text-align:center;">
        Cart is Empty
      </h2>
    `;

    updateCartCount();
    return;
  }

  let cartHTML = "";

  cartsData.forEach((product, index) => {
    cartHTML += `
      <div class="product-card">

        <div class="img">
          <img
            <img
  src="${product.imageurls?.[0] || 'https://dummyimage.com/400x400/ccc/000.png&text=No+Image'}"
  alt="${product.productname}"
/>
          />
        </div>

        <div class="content">
          <h3>Name: <span>${product.productname}</span></h3>
          <h3>Category: <span>${product.category}</span></h3>
          <h3>Price: <span>$${product.price}</span></h3>
        </div>

        <div class="btns">
          <button onclick="deleteFromCart(${index})">
            Remove
          </button>
        </div>

      </div>
    `
   ;
  });


  // PlaceOrder
  cartHTML += `
    <div style="margin-top:20px;">
      <button onclick="placeOrder()">
        Place Order
      </button>
    </div>
  `;


  cartScreen.innerHTML = cartHTML;

  updateCartCount();
}

// ===============================
// Update Cart Count
// ===============================

function updateCartCount() {
  cartBtn.textContent = `Cart (${cartsData.length})`;
}

// ===============================
// Add To Cart
// ===============================

section.addEventListener("click", async (event) => {
  const button = event.target;

  if (!button.classList.contains("add-to-cart-btn")) {
    return;
  }

  const productIndex = Number(button.dataset.index);

  const selectedProduct = productsData[productIndex];

  try {
    await fetch("http://localhost:5000/api/cart", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify(selectedProduct),
    });

    await getCartItems();

    alert("Item added to cart");
  } catch (error) {
    console.error("Add To Cart Error:", error);
  }
});

// ===============================
// Delete From Cart
// ===============================

async function deleteFromCart(index) {
  try {
    await fetch(
      `http://localhost:5000/api/cart/${index}`,
      {
        method: "DELETE",
      }
    );

    await getCartItems();
  } catch (error) {
    console.error("Delete Error:", error);
  }
}

// ===============================
// Navigation
// ===============================

cartBtn.addEventListener("click", () => {
  cartScreen.style.display = "flex";
});

homeBtn.addEventListener("click", () => {
  cartScreen.style.display = "none";
});

// Cart Icon

cartIcon.addEventListener("click", () => {
  cartScreen.style.display = "flex";
});

// Profile Icon

profileIcon.addEventListener("click", () => {
  window.location.href =
    "profile.html";
});

const logoutBtn =
  document.querySelector("#logout");

logoutBtn.addEventListener(
  "click",
  function () {
    localStorage.removeItem("token");

    localStorage.removeItem("user");

    window.location.href =
      "login.html";
  }
);
// ===============================
// Initial Load
// ===============================

getProducts();
getCartItems();

// ===============================
// Order placing
// ===============================

async function placeOrder() {
  if (cartsData.length === 0) {
    alert("Cart is Empty");
    return;
  }

  const user = JSON.parse(
    localStorage.getItem("user")
  );

  const totalPrice = cartsData.reduce(
    (total, item) => total + item.price,
    0
  );

  const orderData = {
    userId: user.id,
    items: cartsData,
    totalPrice,
  };

  try {
    const response = await fetch(
      "http://localhost:5000/api/orders",
      {
        method: "POST",
        headers: {
          "Content-Type":
            "application/json",
        },
        body: JSON.stringify(orderData),
      }
    );

    const data =
      await response.json();

    alert(data.message);

    cartsData = [];

    renderCartsUi();
  } catch (error) {
    console.error(error);

    alert("Order Failed");
  }
}