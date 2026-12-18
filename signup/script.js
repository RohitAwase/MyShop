document.addEventListener("DOMContentLoaded", () => {
  const form = document.getElementById("registrationForm");

  form.addEventListener("submit", (event) => {
    event.preventDefault();

    const firstname = document.getElementById("firstname").value.trim();
    const lastname = document.getElementById("lastname").value.trim();
    const email = document.getElementById("email").value.trim().toLowerCase();
    const password = document.getElementById("password").value;
    const confirmPassword = document.getElementById("confirmPassword").value;

    console.log({
      firstname,
      lastname,
      email,
      password,
      confirmPassword,
    });

    if (password !== confirmPassword) {
      alert("Password and Confirm Password do not match!");
      return;
    }

    let users = MeShop.getUsers();

    const existingUser = users.find((user) => user.email === email);

    if (existingUser) {
      alert("Email already registered. Please login.");
      return;
    }

    const newUser = {
      id: Date.now(),
      firstname,
      lastname,
      email,
      password,
    };

    users.push(newUser);

    localStorage.setItem("users", JSON.stringify(users));

    alert("Signup successful!");

    form.reset();

    window.location.href = "../login/index.html";
  });
});
