/* =========================================================
   COFFEE HAVEN - script.js
   Vanilla JavaScript only. No frameworks.
   Organized into clear, single-purpose functions so this
   can later be swapped for real API / database calls.
   ========================================================= */

/* ---------------------------------------------------------
   1. PRODUCT DATA
   Stored as an array of objects so it can be replaced later
   with a fetch() call to a real API / database endpoint.
   --------------------------------------------------------- */
const products = [
  {
    id: 1,
    name: "Espresso",
    price: 65,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1510707577719-ae7c14805e3a?w=600&q=80",
    description: "Bold, concentrated shot of pure coffee flavor.",
    ingredients: "Espresso beans, water",
    sweetness: "None",
    caffeine: "High"
  },
  {
    id: 2,
    name: "Americano",
    price: 70,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1551030173-122aabc4489c?w=600&q=80",
    description: "Espresso diluted with hot water for a smooth, light body.",
    ingredients: "Espresso, hot water",
    sweetness: "None",
    caffeine: "High"
  },
  {
    id: 3,
    name: "Latte",
    price: 85,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1541167760496-1628856ab772?w=600&q=80",
    description: "Espresso with steamed milk and a thin layer of foam.",
    ingredients: "Espresso, steamed milk, milk foam",
    sweetness: "Medium",
    caffeine: "Medium"
  },
  {
    id: 4,
    name: "Cappuccino",
    price: 85,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1534778101976-62847782c213?w=600&q=80",
    description: "Equal parts espresso, steamed milk, and airy foam.",
    ingredients: "Espresso, steamed milk, foam, cocoa dusting",
    sweetness: "Medium",
    caffeine: "Medium"
  },
  {
    id: 5,
    name: "Mocha",
    price: 95,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1579992357154-faf4bde95b3d?w=600&q=80",
    description: "Espresso and steamed milk with rich chocolate syrup.",
    ingredients: "Espresso, steamed milk, chocolate syrup, whipped cream",
    sweetness: "High",
    caffeine: "Medium"
  },
  {
    id: 6,
    name: "Caramel Macchiato",
    price: 100,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1485808191679-5f86510681a2?w=600&q=80",
    description: "Vanilla-flavored milk marked with espresso and caramel drizzle.",
    ingredients: "Espresso, steamed milk, vanilla syrup, caramel drizzle",
    sweetness: "High",
    caffeine: "Medium"
  },
  {
    id: 7,
    name: "Flat White",
    price: 90,
    category: "Coffee",
    image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=600&q=80",
    description: "Velvety micro-foam milk poured over a double espresso.",
    ingredients: "Double espresso, steamed micro-foam milk",
    sweetness: "Low",
    caffeine: "High"
  },
  {
    id: 8,
    name: "Matcha Latte",
    price: 95,
    category: "Non Coffee",
    image: "https://images.unsplash.com/photo-1515823064-d6e0c04616a7?w=600&q=80",
    description: "Stone-ground Japanese green tea whisked with steamed milk.",
    ingredients: "Matcha powder, steamed milk, syrup",
    sweetness: "Medium",
    caffeine: "Low"
  },
  {
    id: 9,
    name: "Cocoa",
    price: 80,
    category: "Non Coffee",
    image: "https://images.unsplash.com/photo-1542990253-0d0f5be5f0ed?w=600&q=80",
    description: "Warm, comforting hot chocolate topped with whipped cream.",
    ingredients: "Cocoa powder, steamed milk, whipped cream",
    sweetness: "High",
    caffeine: "None"
  },
  {
    id: 10,
    name: "Thai Milk Tea",
    price: 75,
    category: "Non Coffee",
    image: "https://images.unsplash.com/photo-1558857563-b371033873b8?w=600&q=80",
    description: "Classic orange-hued Thai tea with sweetened milk.",
    ingredients: "Thai tea leaves, condensed milk, evaporated milk",
    sweetness: "High",
    caffeine: "Low"
  },
  {
    id: 11,
    name: "Croissant",
    price: 55,
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=600&q=80",
    description: "Buttery, flaky, and baked fresh every morning.",
    ingredients: "Flour, butter, yeast, sugar, salt",
    sweetness: "Low",
    caffeine: "None"
  },
  {
    id: 12,
    name: "Chocolate Muffin",
    price: 60,
    category: "Bakery",
    image: "https://images.unsplash.com/photo-1607958996333-41aef7caefaa?w=600&q=80",
    description: "Soft, moist muffin loaded with chocolate chips.",
    ingredients: "Flour, cocoa, chocolate chips, eggs, sugar",
    sweetness: "High",
    caffeine: "None"
  }
];

/* ---------------------------------------------------------
   2. CART STORAGE HELPERS (LocalStorage)
   --------------------------------------------------------- */
const CART_KEY = "coffeeHavenCart";

/**
 * Load the cart array from LocalStorage.
 * Returns an empty array if nothing is stored yet.
 */
function loadCart() {
  const raw = localStorage.getItem(CART_KEY);
  return raw ? JSON.parse(raw) : [];
}

/**
 * Persist the cart array to LocalStorage.
 */
function saveCart(cart) {
  localStorage.setItem(CART_KEY, JSON.stringify(cart));
}

/**
 * Add a product to the cart by id.
 * If it already exists, increase its quantity instead of duplicating.
 */
function addToCart(productId, qty = 1) {
  const product = products.find((p) => p.id === productId);
  if (!product) return;

  const cart = loadCart();
  const existing = cart.find((item) => item.id === productId);

  if (existing) {
    existing.qty += qty;
  } else {
    cart.push({
      id: product.id,
      name: product.name,
      price: product.price,
      image: product.image,
      qty: qty
    });
  }

  saveCart(cart);
  updateCartCount();
  notify(`${product.name} added to cart`);
}

/**
 * Remove an item from the cart completely.
 */
function removeFromCart(productId) {
  let cart = loadCart();
  cart = cart.filter((item) => item.id !== productId);
  saveCart(cart);
  updateCartCount();
  renderCart();
}

/**
 * Increase or decrease the quantity of a cart item.
 * Removes the item automatically if quantity drops to 0.
 */
function updateQuantity(productId, change) {
  const cart = loadCart();
  const item = cart.find((i) => i.id === productId);
  if (!item) return;

  item.qty += change;

  if (item.qty <= 0) {
    removeFromCart(productId);
    return;
  }

  saveCart(cart);
  updateCartCount();
  renderCart();
}

/**
 * Calculate subtotal, VAT (7%), and grand total from the current cart.
 */
function calculateTotal() {
  const cart = loadCart();
  const subtotal = cart.reduce((sum, item) => sum + item.price * item.qty, 0);
  const vat = subtotal * 0.07;
  const total = subtotal + vat;
  return { subtotal, vat, total };
}

/**
 * Update every "cart count" badge on the current page
 * (navbar icon badge) with the total number of items.
 */
function updateCartCount() {
  const cart = loadCart();
  const count = cart.reduce((sum, item) => sum + item.qty, 0);
  document.querySelectorAll(".cart-count").forEach((el) => {
    el.textContent = count;
    el.style.display = count > 0 ? "inline-flex" : "none";
  });
}

/* ---------------------------------------------------------
   3. SMALL UI HELPER (non-blocking toast using SweetAlert2 if present)
   --------------------------------------------------------- */
function notify(message) {
  if (typeof Swal !== "undefined") {
    Swal.fire({
      toast: true,
      position: "top-end",
      icon: "success",
      title: message,
      showConfirmButton: false,
      timer: 1600,
      timerProgressBar: true
    });
  }
}

/* ---------------------------------------------------------
   4. PRODUCT LISTING PAGE (products.html)
   --------------------------------------------------------- */

/**
 * Render a list of product objects into the #product-grid container.
 * Called on initial load and whenever search/filter changes.
 */
function renderProducts(list) {
  const grid = document.getElementById("product-grid");
  if (!grid) return;

  if (list.length === 0) {
    grid.innerHTML = `<p class="empty-state">No menu items match your search.</p>`;
    return;
  }

  grid.innerHTML = list
    .map(
      (p) => `
    <article class="product-card fade-in">
      <a href="product.html?id=${p.id}" class="product-card-image-link">
        <img src="${p.image}" alt="${p.name}" loading="lazy" class="product-card-image">
      </a>
      <div class="product-card-body">
        <span class="product-card-category">${p.category}</span>
        <h3 class="product-card-title">${p.name}</h3>
        <p class="product-card-desc">${p.description}</p>
        <div class="product-card-footer">
          <span class="product-card-price">฿${p.price}</span>
          <div class="product-card-actions">
            <a href="product.html?id=${p.id}" class="btn btn-outline btn-sm">View Detail</a>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

/**
 * Filter the master product list by search keyword (name match).
 */
function searchProducts(keyword) {
  const term = keyword.trim().toLowerCase();
  return products.filter((p) => p.name.toLowerCase().includes(term));
}

/**
 * Filter the master product list by category.
 * category === "All" returns the full list.
 */
function filterProducts(category) {
  if (category === "All") return products;
  return products.filter((p) => p.category === category);
}

/**
 * Wire up search input + filter buttons together so they compose:
 * typing a search term respects the currently active category, and vice versa.
 */
function initProductsPage() {
  const grid = document.getElementById("product-grid");
  if (!grid) return; // Not on the products page

  const searchInput = document.getElementById("search-input");
  const filterButtons = document.querySelectorAll(".filter-btn");
  let activeCategory = "All";

  function applyFilters() {
    let list = filterProducts(activeCategory);
    const term = searchInput ? searchInput.value.trim().toLowerCase() : "";
    if (term) {
      list = list.filter((p) => p.name.toLowerCase().includes(term));
    }
    renderProducts(list);
  }

  if (searchInput) {
    searchInput.addEventListener("input", applyFilters);
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      filterButtons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");
      activeCategory = btn.dataset.category;
      applyFilters();
    });
  });

  // Initial render with full list
  renderProducts(products);
}

/* ---------------------------------------------------------
   5. PRODUCT DETAIL PAGE (product.html)
   --------------------------------------------------------- */

/**
 * Read the ?id= query parameter from the current URL.
 */
function getProductIdFromUrl() {
  const params = new URLSearchParams(window.location.search);
  return parseInt(params.get("id"), 10);
}

/**
 * Render full detail of a single product into #product-detail.
 */
function renderProductDetail() {
  const container = document.getElementById("product-detail");
  if (!container) return; // Not on the product detail page

  const id = getProductIdFromUrl();
  const product = products.find((p) => p.id === id);

  if (!product) {
    container.innerHTML = `<p class="empty-state">Product not found. <a href="products.html">Back to menu</a></p>`;
    return;
  }

  container.innerHTML = `
    <div class="product-detail-image">
      <img src="${product.image}" alt="${product.name}">
    </div>
    <div class="product-detail-info fade-in">
      <span class="product-card-category">${product.category}</span>
      <h1>${product.name}</h1>
      <p class="product-detail-price">฿${product.price}</p>
      <p class="product-detail-desc">${product.description}</p>
      <ul class="product-detail-specs">
        <li><strong>Ingredients:</strong> ${product.ingredients}</li>
        <li><strong>Sweetness Level:</strong> ${product.sweetness}</li>
        <li><strong>Caffeine Level:</strong> ${product.caffeine}</li>
      </ul>
      <div class="product-detail-actions">
        <button class="btn btn-primary" onclick="addToCart(${product.id})">Add to Cart</button>
        <a href="products.html" class="btn btn-outline">Back</a>
      </div>
    </div>
  `;
}

/* ---------------------------------------------------------
   6. CART PAGE (cart.html)
   --------------------------------------------------------- */

/**
 * Render the full cart table/list into #cart-container,
 * including per-item totals and the grand total summary.
 */
function renderCart() {
  const container = document.getElementById("cart-items");
  const summary = document.getElementById("cart-summary");
  if (!container || !summary) return; // Not on the cart page

  const cart = loadCart();

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-state">Your cart is empty. <a href="products.html">Browse the menu</a></p>`;
    summary.innerHTML = "";
    return;
  }

  container.innerHTML = cart
    .map(
      (item) => `
    <div class="cart-row fade-in">
      <img src="${item.image}" alt="${item.name}" class="cart-row-image">
      <div class="cart-row-info">
        <h4>${item.name}</h4>
        <p>฿${item.price} each</p>
      </div>
      <div class="qty-control">
        <button class="qty-btn" onclick="updateQuantity(${item.id}, -1)" aria-label="Decrease quantity">-</button>
        <span class="qty-value">${item.qty}</span>
        <button class="qty-btn" onclick="updateQuantity(${item.id}, 1)" aria-label="Increase quantity">+</button>
      </div>
      <div class="cart-row-total">฿${item.price * item.qty}</div>
      <button class="remove-btn" onclick="removeFromCart(${item.id})" aria-label="Remove item">
        <i class="fa-solid fa-trash"></i>
      </button>
    </div>
  `
    )
    .join("");

  const { subtotal, vat, total } = calculateTotal();
  summary.innerHTML = `
    <div class="summary-row"><span>Subtotal</span><span>฿${subtotal.toFixed(2)}</span></div>
    <div class="summary-row"><span>VAT (7%)</span><span>฿${vat.toFixed(2)}</span></div>
    <div class="summary-row summary-grand"><span>Grand Total</span><span>฿${total.toFixed(2)}</span></div>
  `;
}

/* ---------------------------------------------------------
   7. CHECKOUT PAGE (checkout.html)
   --------------------------------------------------------- */

/**
 * Render the order summary on the checkout page
 * (read-only list + subtotal / VAT / total).
 */
function renderCheckout() {
  const container = document.getElementById("checkout-summary");
  if (!container) return; // Not on the checkout page

  const cart = loadCart();

  if (cart.length === 0) {
    container.innerHTML = `<p class="empty-state">Your cart is empty. <a href="products.html">Browse the menu</a></p>`;
    const form = document.getElementById("checkout-form");
    if (form) form.style.display = "none";
    return;
  }

  const { subtotal, vat, total } = calculateTotal();

  const itemsHtml = cart
    .map(
      (item) => `
    <div class="summary-row">
      <span>${item.name} × ${item.qty}</span>
      <span>฿${item.price * item.qty}</span>
    </div>
  `
    )
    .join("");

  container.innerHTML = `
    ${itemsHtml}
    <hr class="summary-divider">
    <div class="summary-row"><span>Subtotal</span><span>฿${subtotal.toFixed(2)}</span></div>
    <div class="summary-row"><span>VAT (7%)</span><span>฿${vat.toFixed(2)}</span></div>
    <div class="summary-row summary-grand"><span>Total</span><span>฿${total.toFixed(2)}</span></div>
  `;
}

/**
 * Handle checkout form submission:
 * validate required fields, show a success alert, clear the cart,
 * then redirect back to the home page.
 */
function initCheckoutForm() {
  const form = document.getElementById("checkout-form");
  if (!form) return; // Not on the checkout page

  form.addEventListener("submit", function (e) {
    e.preventDefault();

    const cart = loadCart();
    if (cart.length === 0) {
      notify("Your cart is empty");
      return;
    }

    // Basic required-field validation
    const name = document.getElementById("customer-name").value.trim();
    const phone = document.getElementById("customer-phone").value.trim();
    const email = document.getElementById("customer-email").value.trim();
    const address = document.getElementById("customer-address").value.trim();

    if (!name || !phone || !email || !address) {
      if (typeof Swal !== "undefined") {
        Swal.fire({
          icon: "warning",
          title: "Missing Information",
          text: "Please fill in all required fields before confirming your order."
        });
      }
      return;
    }

    // Simulated order confirmation
    if (typeof Swal !== "undefined") {
      Swal.fire({
        icon: "success",
        title: "Order Confirmed!",
        text: "Thank you for your order. We are brewing it now!",
        confirmButtonColor: "#6F4E37"
      }).then(() => {
        localStorage.removeItem(CART_KEY);
        window.location.href = "index.html";
      });
    } else {
      localStorage.removeItem(CART_KEY);
      window.location.href = "index.html";
    }
  });
}

/* ---------------------------------------------------------
   8. SHARED PAGE BEHAVIOR (all pages)
   --------------------------------------------------------- */

/**
 * Highlight active navbar link based on current file name.
 */
function highlightActiveNavLink() {
  const currentPage = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".navbar-link").forEach((link) => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    }
  });
}

/**
 * Toggle the mobile hamburger navbar menu open/closed.
 */
function initMobileNav() {
  const toggle = document.getElementById("nav-toggle");
  const menu = document.getElementById("navbar-menu");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("open");
    toggle.classList.toggle("open");
  });
}

/**
 * Reveal elements with the .fade-in class as they scroll into view,
 * using IntersectionObserver for a lightweight scroll-reveal effect.
 */
function initScrollReveal() {
  const targets = document.querySelectorAll(".fade-in, .reveal-on-scroll");
  if (!("IntersectionObserver" in window) || targets.length === 0) {
    targets.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 }
  );

  targets.forEach((el) => observer.observe(el));
}

/**
 * Hide the loading overlay once the page has fully rendered.
 */
function hideLoadingOverlay() {
  const overlay = document.getElementById("loading-overlay");
  if (!overlay) return;
  window.addEventListener("load", () => {
    setTimeout(() => overlay.classList.add("hidden"), 400);
  });
}

/**
 * Smooth-scroll for in-page anchor links (e.g. Home hero "Order Now").
 */
function initSmoothScroll() {
  document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
    anchor.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href").slice(1);
      const target = document.getElementById(targetId);
      if (target) {
        e.preventDefault();
        target.scrollIntoView({ behavior: "smooth" });
      }
    });
  });
}

/**
 * Render the "Popular Menu" section on the home page
 * with a fixed selection of best-selling items.
 */
function renderPopularMenu() {
  const container = document.getElementById("popular-menu-grid");
  if (!container) return; // Not on the home page

  const popularIds = [3, 4, 5, 6, 8, 11];
  const popularItems = products.filter((p) => popularIds.includes(p.id));

  container.innerHTML = popularItems
    .map(
      (p) => `
    <article class="product-card fade-in">
      <a href="product.html?id=${p.id}" class="product-card-image-link">
        <img src="${p.image}" alt="${p.name}" loading="lazy" class="product-card-image">
      </a>
      <div class="product-card-body">
        <span class="product-card-category">${p.category}</span>
        <h3 class="product-card-title">${p.name}</h3>
        <p class="product-card-desc">${p.description}</p>
        <div class="product-card-footer">
          <span class="product-card-price">฿${p.price}</span>
          <div class="product-card-actions">
            <a href="product.html?id=${p.id}" class="btn btn-outline btn-sm">View Detail</a>
            <button class="btn btn-primary btn-sm" onclick="addToCart(${p.id})">Add to Cart</button>
          </div>
        </div>
      </div>
    </article>
  `
    )
    .join("");
}

/* ---------------------------------------------------------
   9. INIT — runs once the DOM is ready, on every page.
   Each function safely no-ops if its target elements
   aren't present on the current page.
   --------------------------------------------------------- */
document.addEventListener("DOMContentLoaded", function () {
  hideLoadingOverlay();
  highlightActiveNavLink();
  initMobileNav();
  initSmoothScroll();
  updateCartCount();

  renderPopularMenu();     // index.html
  initProductsPage();      // products.html
  renderProductDetail();   // product.html
  renderCart();            // cart.html
  renderCheckout();        // checkout.html
  initCheckoutForm();      // checkout.html

  initScrollReveal();
});
