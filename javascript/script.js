// CART FUNCTIONALITY
let cart = JSON.parse(localStorage.getItem("cart")) || [];
const cartCount = document.getElementById("cart-count");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");
const clearCartBtn = document.getElementById("clear-cart");

updateCart();

// Add to cart
document.querySelectorAll(".add-to-cart").forEach((button) => {
  button.addEventListener("click", function () {
    const productCard = this.closest(".product-card");
    const name = productCard.querySelector(".card-title").innerText;
    const price = parseInt(
      productCard.querySelector("[data-price]").getAttribute("data-price")
    );

    cart.push({ name, price });

    // Save to localStorage
    saveCart();

    updateCart();
  });
});

// Update cart display and total
function updateCart() {
  cartItems.innerHTML = "";
  let total = 0;

  cart.forEach((item) => {
    total += item.price;
    const li = document.createElement("li");
    li.classList.add(
      "list-group-item",
      "d-flex",
      "justify-content-between",
      "align-items-center"
    );
    li.innerHTML = `${item.name} <span class="text-success">₦${item.price.toLocaleString()}</span>`;
    cartItems.appendChild(li);
  });

  cartCount.innerText = cart.length;
  cartTotal.innerText = `₦${total.toLocaleString()}`;
}

// Clear cart button
clearCartBtn.addEventListener("click", () => {
  cart = [];
  saveCart();
  updateCart();
});

// Save cart to localStorage
function saveCart() {
  localStorage.setItem("cart", JSON.stringify(cart));
}
// VIEW MORE/LESS FUNCTIONALITY

document.addEventListener("DOMContentLoaded", function () {
  const viewMoreBtn = document.getElementById("viewMoreBtn");
  const moreDeals = document.getElementById("moreDeals");


  const isExpanded = localStorage.getItem("viewMoreExpanded") === "true";

  if (isExpanded) {
    showMoreDeals(false); 
  } else {
    hideMoreDeals(false);
  }

  viewMoreBtn.addEventListener("click", function () {
    if (moreDeals.classList.contains("d-none")) {
      showMoreDeals(true);
    } else {
      hideMoreDeals(true);
    }
  });

  function showMoreDeals(scroll = true) {
    moreDeals.classList.remove("d-none");
    viewMoreBtn.textContent = "Show Less";
    localStorage.setItem("viewMoreExpanded", "true");

    if (scroll) {
      moreDeals.scrollIntoView({ behavior: "smooth" });
    }
  }

  function hideMoreDeals(scroll = true) {
    moreDeals.classList.add("d-none");
    viewMoreBtn.textContent = "View More";
    localStorage.setItem("viewMoreExpanded", "false");

    if (scroll) {
      window.scrollTo({ top: 0, behavior: "smooth" });
    }
  }
});
document.addEventListener("DOMContentLoaded", function () {
  const searchInput = document.getElementById("siteSearch");
  const searchBtn = document.getElementById("searchBtn");

  const searchableItems = document.querySelectorAll(".card, section, .category-item, .product-card");

  function performSearch() {
    const query = searchInput.value.toLowerCase().trim();

    searchableItems.forEach(item => {
      const text = item.textContent.toLowerCase();

      if (text.includes(query) || query === "") {
        item.style.display = ""; // show
      } else {
        item.style.display = "none"; // hide
      }
    });
  }

  searchInput.addEventListener("input", performSearch);
  searchBtn.addEventListener("click", performSearch);
});
document.addEventListener("DOMContentLoaded", function () {
  const categoryItems = document.querySelectorAll(".category-item");
  const cards = document.querySelectorAll("[data-category]");

  categoryItems.forEach(item => {
    item.addEventListener("click", () => {
      categoryItems.forEach(i => i.classList.remove("active"));
      item.classList.add("active");

      const category = item.getAttribute("data-category");

      cards.forEach(card => {
        if (category === "all" || card.getAttribute("data-category") === category) {
          card.style.display = "block";
        } else {
          card.style.display = "none";
        }
      });
    });
  });
});
document.addEventListener("DOMContentLoaded", function () {
  const loginNavItem = document.getElementById("loginNavItem");
  const signupNavItem = document.getElementById("signupNavItem");
  const accountNavItem = document.getElementById("accountNavItem");
  const navbarUsername = document.getElementById("navbarUsername");
  const logoutBtn = document.getElementById("logoutBtn");

  // Check if user is logged in
  const savedUser = JSON.parse(localStorage.getItem("loggedInUser"));
  if (savedUser) showLoggedIn(savedUser.username);

  // SIGNUP
  const signupForm = document.getElementById("signupForm");
  signupForm?.addEventListener("submit", (e) => {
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

  // LOGIN
  const loginForm = document.getElementById("loginForm");
  loginForm?.addEventListener("submit", (e) => {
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

  // LOGOUT
  logoutBtn?.addEventListener("click", () => {
    localStorage.removeItem("loggedInUser");
    showLoggedOut();
  });

  // Functions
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

// Get checkout button
const checkoutBtn = document.querySelector('.btn-success');
const cartModal = document.getElementById('cartModal');

// Function to handle checkout
checkoutBtn.addEventListener('click', () => {
  const cartItems = JSON.parse(localStorage.getItem('cart')) || [];

  if (cartItems.length === 0) {
    alert('🛒 Your cart is empty. Please add items before checking out.');
    return;
  }

  // Calculate total
  const total = cartItems.reduce((sum, item) => sum + item.price, 0);

  // Simulate placing order
  alert(`✅ Order placed successfully!\n\nTotal Amount: ₦${total.toLocaleString()}\nThank you for choosing Black's Kitchen 🍲`);

  // Save last order to localStorage
  localStorage.setItem('lastOrder', JSON.stringify(cartItems));

  // Clear the cart
  localStorage.removeItem('cart');
  document.getElementById('cart-items').innerHTML = '';
  document.getElementById('cart-total').textContent = '₦0';
  document.getElementById('cart-count').textContent = '0';

  // Close modal after short delay
  const modal = bootstrap.Modal.getInstance(cartModal);
  setTimeout(() => modal.hide(), 800);
});

document.addEventListener("DOMContentLoaded", function () {
  const footerYear = document.getElementById("footer-year");
  const footerLinks = document.querySelectorAll(".footer-link");
  const footerContent = document.getElementById("footer-content");

  // Automatically update year
  footerYear.textContent = new Date().getFullYear();

  // Write-ups for each section
  const footerTexts = {
    about: "At Black's Kitchen, we believe in bringing you the finest meals made from fresh ingredients, crafted with love and tradition. every meal is cooked with love and care to satisfy customer's cravings",
    menu: "Our menu features a blend of local and continental dishes prepared to perfection — explore, taste, and enjoy every bite!",
    contact: "Got questions or feedback? Reach us via email at chidozieclement435@gmail.com/091333370090 or visit our prot Harcourt branch anytime for enquiries and ready meals."
  };

  // When a footer link is clicked
  footerLinks.forEach(link => {
    link.addEventListener("click", e => {
      e.preventDefault();

      const section = link.getAttribute("data-section");
      footerContent.textContent = footerTexts[section];

      // Optional: smooth animation
      footerContent.classList.add("fade-in");
      setTimeout(() => footerContent.classList.remove("fade-in"), 500);
    });
  });
});
