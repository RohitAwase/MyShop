document.addEventListener("DOMContentLoaded", () => {
  const cartContainer = document.getElementById("cart-container");
  const checkList = document.getElementById("check-list");

  function renderCart() {
    const cart = MeShop.getCart();

    cartContainer.innerHTML = "";
    checkList.innerHTML = "";

    if (cart.length === 0) {
      cartContainer.innerHTML = "<h3>Your cart is empty!</h3>";
      checkList.hidden = true;
      return;
    }

    checkList.hidden = false;

    cart.forEach((item) => {
      const card = document.createElement("div");
      card.className = "cart-item";

      const image = document.createElement("img");
      image.src = item.image;
      image.alt = item.title;
      image.width = 100;

      const title = document.createElement("h3");
      title.textContent = item.title;

      const price = document.createElement("p");
      price.textContent = `Price: $${item.price.toFixed(2)}`;

      const quantity = document.createElement("p");
      quantity.textContent = `Quantity: ${item.quantity}`;

      const subtotal = document.createElement("p");
      subtotal.textContent = `Subtotal: $${(item.price * item.quantity).toFixed(2)}`;

      const decrease = document.createElement("button");
      decrease.textContent = "-";
      decrease.dataset.action = "decrease";
      decrease.dataset.id = item.id;

      const increase = document.createElement("button");
      increase.textContent = "+";
      increase.dataset.action = "increase";
      increase.dataset.id = item.id;

      const remove = document.createElement("button");
      remove.textContent = "Remove";
      remove.dataset.action = "remove";
      remove.dataset.id = item.id;

      card.append(
        image,
        title,
        price,
        quantity,
        subtotal,
        decrease,
        increase,
        remove,
      );

      cartContainer.appendChild(card);
    });

    const total = cart.reduce(
      (sum, item) => sum + item.price * item.quantity,
      0,
    );

    const totalItem = document.createElement("li");
    totalItem.textContent = `Total: $${total.toFixed(2)}`;

    checkList.appendChild(totalItem);

    const checkoutItem = document.createElement("li");
    const checkoutButton = document.createElement("button");

    checkoutButton.id = "checkout-btn";
    checkoutButton.textContent = "Checkout";

    checkoutItem.appendChild(checkoutButton);
    checkList.appendChild(checkoutItem);

    checkoutButton.addEventListener("click", () => {
      const currentCart = MeShop.getCart();

      if (currentCart.length === 0) {
        alert("Your cart is empty!");
        return;
      }

      window.startRazorpayPayment(currentCart);
    });
  }

  cartContainer.addEventListener("click", (event) => {
    const action = event.target.dataset.action;
    const id = Number(event.target.dataset.id);

    if (!action || !id) return;

    let cart = MeShop.getCart();

    if (action === "increase") {
      cart = cart.map((item) =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item,
      );
    }

    if (action === "decrease") {
      cart = cart
        .map((item) =>
          item.id === id ? { ...item, quantity: item.quantity - 1 } : item,
        )
        .filter((item) => item.quantity > 0);
    }

    if (action === "remove") {
      cart = cart.filter((item) => item.id !== id);
    }

    MeShop.saveCart(cart);
    renderCart();
  });

  renderCart();
});
