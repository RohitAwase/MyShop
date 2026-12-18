document.addEventListener("DOMContentLoaded", () => {
  const user = MeShop.getCurrentUser();

  if (!user) {
    alert("Please login first!");
    window.location.href = "../login/index.html";
    return;
  }

  const firstName = document.getElementById("firstname");
  const lastName = document.getElementById("lastname");

  firstName.value = user.firstname;
  lastName.value = user.lastname;

  // Update name
  document.getElementById("name").addEventListener("submit", (event) => {
    event.preventDefault();

    const updatedFirstName = firstName.value.trim();
    const updatedLastName = lastName.value.trim();

    if (!updatedFirstName || !updatedLastName) {
      alert("Please enter both names.");
      return;
    }

    updateUser({
      firstname: updatedFirstName,
      lastname: updatedLastName,
    });

    alert("Profile updated successfully!");
  });

  // Change password
  document
    .getElementById("passwordForm")
    .addEventListener("submit", (event) => {
      event.preventDefault();

      const oldPassword = document.getElementById("oldPassword").value;

      const newPassword = document.getElementById("newPassword").value;

      const confirmPassword = document.getElementById("confirmPassword").value;

      if (oldPassword !== user.password) {
        alert("Old password is incorrect!");
        return;
      }

      if (newPassword !== confirmPassword) {
        alert("New passwords do not match!");
        return;
      }

      if (newPassword === oldPassword) {
        alert("New password must be different!");
        return;
      }

      updateUser({ password: newPassword });

      document.getElementById("passwordForm").reset();

      alert("Password changed successfully!");
    });

  // Update both users and currentUser in localStorage
  function updateUser(changes) {
    const updatedUser = {
      ...user,
      ...changes,
    };

    const users = MeShop.getUsers();

    const updatedUsers = users.map((item) =>
      item.id === user.id ? updatedUser : item,
    );

    localStorage.setItem("users", JSON.stringify(updatedUsers));

    localStorage.setItem("currentUser", JSON.stringify(updatedUser));

    Object.assign(user, changes);
  }

  // Logout
  document.getElementById("logout").addEventListener("click", () => {
    localStorage.removeItem("currentUser");

    alert("Logged out successfully!");

    window.location.href = "../login/index.html";
  });
});
