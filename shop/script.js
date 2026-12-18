document.addEventListener("DOMContentLoaded", async () => {
  const API_URL = "https://fakestoreapi.com/products";

  const mainContent = document.querySelector("main-content");
  const searchInput = mainContent.querySelector('input[type="text"]');

  const filters = document.querySelectorAll(".filter");
  const ratingSlider = document.getElementById("range");

  const colorInputs = ["red", "blue", "green", "black", "white"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const sizeInputs = ["s", "m", "l", "xl"]
    .map((id) => document.getElementById(id))
    .filter(Boolean);

  const priceInputs = document.querySelectorAll('input[name="prange"]');

  const colors = ["red", "blue", "green", "black", "white"];
  const sizes = ["s", "m", "l", "xl"];

  let products = [];
  let searchText = "";
  let activeCategory = "all";
  let minimumRating = 0;
  let selectedPrices = [];
  let selectedColors = [];
  let selectedSizes = [];

  // Randomly assign colors and sizes
  function getRandomOptions(array) {
    const shuffled = [...array].sort(() => Math.random() - 0.5);

    return shuffled.slice(0, Math.floor(Math.random() * array.length) + 1);
  }

  function addRandomOptions(product) {
    return {
      ...product,
      colours: getRandomOptions(colors),
      sizes: getRandomOptions(sizes),
    };
  }

  // Fetch products
  async function fetchProducts() {
    try {
      const response = await fetch(API_URL);

      if (!response.ok) {
        throw new Error("Unable to fetch products");
      }

      const data = await response.json();

      products = data.map(addRandomOptions);

      localStorage.setItem("products", JSON.stringify(products));

      renderProducts();
    } catch (error) {
      console.error(error);

      products = JSON.parse(localStorage.getItem("products")) || [];

      if (products.length) {
        renderProducts();
      } else {
        mainContent.innerHTML +=
          "<p>Unable to load products. Please refresh.</p>";
      }
    }
  }

  // Convert API category into a simple category name
  function getCategory(product) {
    const category = product.category.toLowerCase();

    if (category === "men's clothing") return "mens";
    if (category === "women's clothing") return "womens";
    if (category === "jewelery") return "jewellery";
    if (category === "electronics") return "electronics";

    return category;
  }

  // Price range filtering
  function matchesPrice(price) {
    if (selectedPrices.length === 0) return true;

    return selectedPrices.some((range) => {
      switch (range) {
        case "0-25":
          return price >= 0 && price <= 25;

        case "25-50":
          return price > 25 && price <= 50;

        case "50-100":
          return price > 50 && price <= 100;

        case "100on":
          return price > 100;

        default:
          return true;
      }
    });
  }

  // Apply all filters
  function getFilteredProducts() {
    return products.filter((product) => {
      const category = getCategory(product);

      const matchesSearch = product.title
        .toLowerCase()
        .includes(searchText.toLowerCase());

      const matchesCategory =
        activeCategory === "all" || category === activeCategory;

      const matchesRating = product.rating.rate >= minimumRating;

      const matchesColors =
        selectedColors.length === 0 ||
        selectedColors.some((color) => product.colours.includes(color));

      const matchesSizes =
        selectedSizes.length === 0 ||
        selectedSizes.some((size) => product.sizes.includes(size));

      return (
        matchesSearch &&
        matchesCategory &&
        matchesRating &&
        matchesColors &&
        matchesSizes &&
        matchesPrice(product.price)
      );
    });
  }

  // Create product card
  function createProductCard(product) {
    const card = document.createElement("div");
    card.className = "item";
    card.dataset.id = product.id;

    const image = document.createElement("img");
    image.src = product.image;
    image.alt = product.title;

    const info = document.createElement("div");
    info.className = "info";

    const title = document.createElement("h4");
    title.textContent = product.title;

    const price = document.createElement("div");
    price.className = "price";
    price.textContent = `$${product.price.toFixed(2)}`;

    const size = document.createElement("div");
    size.className = "sized";
    size.textContent = product.sizes.join(", ").toUpperCase();

    const colorsText = document.createElement("div");
    colorsText.className = "colors";
    colorsText.textContent = "Colors: " + product.colours.join(", ");

    const rating = document.createElement("div");
    rating.className = "row";
    rating.textContent = `Rating: ${product.rating.rate} ⭐`;

    const category = document.createElement("p");
    category.textContent = product.category;

    const addButton = document.createElement("button");
    addButton.textContent = "Add to Cart";
    addButton.dataset.id = product.id;
    addButton.className = "addBtn";

    info.append(title, price, size, colorsText, rating, category);

    card.append(image, info, addButton);

    return card;
  }

  // Render products in category sections
  function renderProducts() {
    const filteredProducts = getFilteredProducts();

    const categories = [
      { key: "mens", title: "Men's Clothing" },
      { key: "womens", title: "Women's Clothing" },
      { key: "jewellery", title: "Jewellery" },
      { key: "electronics", title: "Electronics" },
    ];

    // Remove the old static sections but preserve search and filters
    mainContent
      .querySelectorAll(".product-section")
      .forEach((section) => section.remove());

    let totalDisplayed = 0;

    categories.forEach((category) => {
      const categoryProducts = filteredProducts.filter(
        (product) => getCategory(product) === category.key,
      );

      if (activeCategory !== "all" && activeCategory !== category.key) {
        return;
      }

      if (categoryProducts.length === 0) return;

      const section = document.createElement("section");
      section.className = "product-section";

      const heading = document.createElement("h3");
      heading.textContent = category.title;

      const items = document.createElement("div");
      items.className = "items";

      categoryProducts.forEach((product) => {
        items.appendChild(createProductCard(product));
      });

      section.append(heading, items);
      mainContent.appendChild(section);

      totalDisplayed += categoryProducts.length;
    });

    let message = mainContent.querySelector(".no-products");

    if (totalDisplayed === 0) {
      if (!message) {
        message = document.createElement("p");
        message.className = "no-products";
        mainContent.appendChild(message);
      }

      message.textContent = `Couldn't find products matching "${searchText}".`;
    } else if (message) {
      message.remove();
    }
  }

  // Search
  searchInput.addEventListener("input", (event) => {
    searchText = event.target.value;
    console.log("Searching:", searchText);
    renderProducts();
  });

  // Category filters
  filters.forEach((button) => {
    button.addEventListener("click", () => {
      filters.forEach((filter) => filter.classList.remove("active"));

      button.classList.add("active");

      const category = button.textContent.trim().toLowerCase();

      const categoryMap = {
        all: "all",
        mens: "mens",
        womens: "womens",
        jewellery: "jewellery",
        electronics: "electronics",
      };

      activeCategory = categoryMap[category.replace(/\s/g, "")] || "all";

      renderProducts();
    });
  });

  // Color filters
  colorInputs.forEach((input) => {
    input.addEventListener("change", () => {
      selectedColors = colorInputs
        .filter((item) => item.checked)
        .map((item) => item.id);

      renderProducts();
    });
  });

  // Size filters
  sizeInputs.forEach((input) => {
    input.addEventListener("change", () => {
      selectedSizes = sizeInputs
        .filter((item) => item.checked)
        .map((item) => item.id);

      renderProducts();
    });
  });

  // Rating slider
  ratingSlider.addEventListener("input", () => {
    minimumRating = Number(ratingSlider.value);
    renderProducts();
  });

  // Price checkboxes
  priceInputs.forEach((input) => {
    input.addEventListener("change", () => {
      selectedPrices = Array.from(priceInputs)
        .filter((item) => item.checked)
        .map((item) => item.id);

      renderProducts();
    });
  });

  // Add to cart
  mainContent.addEventListener("click", (event) => {
    const button = event.target.closest(".addBtn");

    if (!button) return;

    const productId = Number(button.dataset.id);

    const product = products.find((item) => item.id === productId);

    if (!product) return;

    const cart = MeShop.getCart();

    const existingProduct = cart.find((item) => item.id === productId);

    if (existingProduct) {
      existingProduct.quantity++;
    } else {
      cart.push({
        ...product,
        quantity: 1,
      });
    }

    MeShop.saveCart(cart);

    button.textContent = "Added!";

    setTimeout(() => {
      button.textContent = "Add to Cart";
    }, 1000);

    console.log("Added to cart:", product.title);
  });

  await fetchProducts();
});
