// ===============================
// 🛒 CART FUNCTIONALITY
// ===============================
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");

updateCart();

// Add to cart
document.querySelectorAll(".add-to-cart").forEach(button => {
  button.addEventListener("click", function () {
    const productCard = this.closest(".product-card");
    const name = productCard.querySelector(".card-title").innerText;
    const price = parseInt(productCard.querySelector("[data-price]").getAttribute("data-price"));

    cart.push({ name, price });
    saveCart();
    updateCart();
  });
});

// Update cart display and total
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach(item => {
    total += item.price;
    const li = document.createElement("li");
    li.classList.add("list-group-item", "d-flex", "justify-content-between", "align-items-center");
    li.innerHTML = `${item.name} <span class="text-success">₦${item.price.toLocaleString()}</span>`;
    cartItems.appendChild(li);
  });

  cartCount.innerText = cart.length;
  cartTotal.innerText = `₦${total.toLocaleString()}`;
}

// Clear cart
clearCartBtn?.addEventListener("click", () => {
  cart = [];
  saveCart();
  updateCart();
});

function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}


// ===============================
// 🔍 SEARCH FUNCTIONALITY
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("siteSearch");
  const searchBtn = document.getElementById("searchBtn");
  const searchableItems = document.querySelectorAll(".card, section, .category-item, .product-card");

  function performSearch() {
    const query = searchInput.value.toLowerCase().trim();
    searchableItems.forEach(item => {
      const text = item.textContent.toLowerCase();
      item.style.display = text.includes(query) || query === "" ? "" : "none";
    });
  }

  searchInput.addEventListener("input", performSearch);
  searchBtn.addEventListener("click", performSearch);
});


// ===============================
// 🍱 CATEGORY & VIEW MORE FUNCTIONALITY (with Local Storage)
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const viewMoreBtn = document.getElementById("viewMoreBtn");
  const moreItems = document.querySelectorAll(".more-item");
  const categoryItems = document.querySelectorAll(".category-item");
  const productCards = document.querySelectorAll(".product-card");

  // Restore state from localStorage
  const isExpanded = localStorage.getItem("viewMoreExpanded") === "true";
  if (isExpanded) {
    moreItems.forEach(item => item.classList.remove("d-none"));
    if (viewMoreBtn) viewMoreBtn.textContent = "Show Less";
  } else {
    moreItems.forEach(item => item.classList.add("d-none"));
    if (viewMoreBtn) viewMoreBtn.textContent = "View More";
  }

  // View More button click
  viewMoreBtn?.addEventListener("click", () => {
    const isHidden = [...moreItems].some(item => item.classList.contains("d-none"));
    if (isHidden) {
      moreItems.forEach(item => item.classList.remove("d-none"));
      viewMoreBtn.textContent = "Show Less";
      localStorage.setItem("viewMoreExpanded", "true");
    } else {
      moreItems.forEach(item => item.classList.add("d-none"));
      viewMoreBtn.textContent = "View More";
      localStorage.setItem("viewMoreExpanded", "false");
      categoryItems.forEach(i => i.classList.remove("active"));
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  });

  // Category filter
  categoryItems.forEach(category => {
    category.addEventListener("click", () => {
      categoryItems.forEach(i => i.classList.remove("active"));
      category.classList.add("active");

      const selectedCategory = category.getAttribute("data-category");

      // Always show all items when filtering
      moreItems.forEach(item => item.classList.remove("d-none"));
      if (viewMoreBtn) {
        viewMoreBtn.textContent = "Show Less";
        localStorage.setItem("viewMoreExpanded", "true");
      }

      productCards.forEach(card => {
        const cardCategory = card.getAttribute("data-category");
        const col = card.closest(".col-6, .col-md-3, .col-sm-6");
        if (selectedCategory === "all" || cardCategory === selectedCategory) {
          col.classList.remove("d-none");
        } else {
          col.classList.add("d-none");
        }
      });
    });
  });
});


// ===============================
// 👤 LOGIN & SIGNUP FUNCTIONALITY
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const loginNavItem = document.getElementById("loginNavItem");
  const signupNavItem = document.getElementById("signupNavItem");
  const accountNavItem = document.getElementById("accountNavItem");
  const navbarUsername = document.getElementById("navbarUsername");
  const logoutBtn = document.getElementById("logoutBtn");

  const savedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (savedUser) showLoggedIn(savedUser.username);

  // Signup
  const signupForm = document.getElementById("signupForm");
  signupForm?.addEventListener("submit", e => {
    e.preventDefault();
    const username = document.getElementById("signupUsername").value.trim();
    const email = document.getElementById("signupEmail").value.trim();
    const password = document.getElementById("signupPassword").value.trim();

    if (username && email && password) {
      const user = { username, email, password };
      localStorage.setItem("registeredUser", JSON.stringify(user));
      localStorage.setItem("loggedInUser", JSON.stringify(user));
      showLoggedIn(username);
      bootstrap.Modal.getInstance(document.getElementById("signupModal")).hide();
    }
  });

  // Login
  const loginForm = document.getElementById("loginForm");
  loginForm?.addEventListener("submit", e => {
    e.preventDefault();
    const email = document.getElementById("loginEmail").value.trim();
    const password = document.getElementById("loginPassword").value.trim();
    const registered = JSON.parse(localStorage.getItem("registeredUser"));

    if (registered && registered.email === email && registered.password === password) {
      localStorage.setItem("loggedInUser", JSON.stringify(registered));
      showLoggedIn(registered.username);
      bootstrap.Modal.getInstance(document.getElementById("loginModal")).hide();
    } else {
      alert("Invalid email or password!");
    }
  });

  // Logout
  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    showLoggedOut();
  });

  function showLoggedIn(username) {
    loginNavItem.classList.add("d-none");
    signupNavItem.classList.add("d-none");
    accountNavItem.classList.remove("d-none");
    navbarUsername.textContent = username;
  }

  function showLoggedOut() {
    loginNavItem.classList.remove("d-none");
    signupNavItem.classList.remove("d-none");
    accountNavItem.classList.add("d-none");
  }
});


// ===============================
// 💳 CHECKOUT FUNCTIONALITY
// ===============================
const checkoutBtn = document.querySelector(".btn-success");
const cartModal = document.getElementById("cartModal");

checkoutBtn?.addEventListener("click", () => {
  const cartItems = JSON.parse(localStorage.getItem("cart")) || [];

  if (cartItems.length === 0) {
    alert("🛒 Your cart is empty. Please add items before checking out.");
    return;
  }

  const total = cartItems.reduce((sum, item) => sum + item.price, 0);
  alert(`✅ Order placed successfully!\n\nTotal Amount: ₦${total.toLocaleString()}\nThank you for choosing Black's Kitchen 🍲`);

  localStorage.setItem("lastOrder", JSON.stringify(cartItems));
  localStorage.removeItem("cart");
  document.getElementById("cart-items").innerHTML = "";
  document.getElementById("cart-total").textContent = "₦0";
  document.getElementById("cart-count").textContent = "0";

  const modal = bootstrap.Modal.getInstance(cartModal);
  setTimeout(() => modal.hide(), 800);
});


// ===============================
// 📜 FOOTER FUNCTIONALITY
// ===============================
document.addEventListener("DOMContentLoaded", function () {
  const footerYear = document.getElementById("footer-year");
  const footerLinks = document.querySelectorAll(".footer-link");
  const footerContent = document.getElementById("footer-content");

  footerYear.textContent = new Date().getFullYear();

  const footerTexts = {
    about: "At Black's Kitchen, we believe in bringing you the finest meals made from fresh ingredients, crafted with love and tradition.",
    menu: "Our menu features a blend of local and continental dishes prepared to perfection — explore, taste, and enjoy every bite!",
    contact: "Got questions or feedback? Reach us via email at chidozieclement435@gmail.com or call 091333370090. Visit our Port Harcourt branch anytime for inquiries and ready meals."
  };

  footerLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();
      const section = link.getAttribute("data-section");
      footerContent.textContent = footerTexts[section];
      footerContent.classList.add("fade-in");
      setTimeout(() => footerContent.classList.remove("fade-in"), 500);
    });
  });
});
