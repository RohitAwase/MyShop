class MyShopNavbar extends HTMLElement {
  connectedCallback() {
    const path = window.location.pathname;
    const isRoot = !["shop", "signup", "login", "profile", "cart"].some(
      (page) => path.includes(`/${page}/`),
    );

    const prefix = isRoot ? "./" : "../";

    const currentUser = JSON.parse(localStorage.getItem("currentUser"));

    this.innerHTML = `
      <nav class="navbar">
        <div class="nav-left">
          <a href="${prefix}index.html">MyShop.</a>
        </div>

        <div class="nav-right">
          <a href="${prefix}index.html">Home</a>

          ${
            currentUser
              ? `
                <a href="${prefix}shop/index.html">Shop</a>
                <a href="${prefix}cart/index.html">Cart</a>
                <a href="${prefix}profile/index.html">Profile</a>
                <a id="logout-btn">Logout</a>
              `
              : `
                <a href="${prefix}login/index.html">Login</a>
                <a href="${prefix}signup/index.html">Signup</a>
              `
          }
        </div>
      </nav>
    `;

    const logoutButton = this.querySelector("#logout-btn");

    if (logoutButton) {
      logoutButton.addEventListener("click", () => {
        localStorage.removeItem("currentUser");
        window.location.href = prefix + "login/index.html";
      });
    }
  }
}

customElements.define("myshop-navbar", MyShopNavbar);

// Common application functions
window.MeShop = {
  getUsers() {
    return JSON.parse(localStorage.getItem("users")) || [];
  },

  getCurrentUser() {
    return JSON.parse(localStorage.getItem("currentUser"));
  },

  getCart() {
    return JSON.parse(localStorage.getItem("cart")) || [];
  },

  saveCart(cart) {
    localStorage.setItem("cart", JSON.stringify(cart));
  },

  isLoggedIn() {
    const user = this.getCurrentUser();
    return Boolean(user && user.token);
  },

  protectPage() {
    const protectedPages = ["/shop/", "/cart/", "/profile/"];

    const path = window.location.pathname;

    if (
      protectedPages.some((page) => path.includes(page)) &&
      !this.isLoggedIn()
    ) {
      alert("Please login first!");
      window.location.href = "../login/index.html";
    }
  },
};

document.addEventListener("DOMContentLoaded", () => {
  MeShop.protectPage();
});
