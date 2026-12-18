document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("loginForm");

  function generateToken() {
    const bytes = new Uint8Array(16);

    crypto.getRandomValues(bytes);

    return Array.from(bytes)
      .map((byte) => byte.toString(16).padStart(2, "0"))
      .join("");
  }

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const email = document.getElementById("email").value.trim().toLowerCase();

    const password = document.getElementById("password").value;

    console.log({ email, password });

    const users = MeShop.getUsers();

    const currentUser = users.find(
      (user) => user.email === email && user.password === password,
    );

    if (!currentUser) {
      alert("Invalid email or password!");
      return;
    }

    const loggedInUser = {
      ...currentUser,
      token: generateToken(),
    };

    localStorage.setItem("currentUser", JSON.stringify(loggedInUser));

    alert("Login successful!");

    window.location.href = "../shop/index.html";
  });
});
