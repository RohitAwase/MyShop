window.startRazorpayPayment = function (cart) {
  const user = MeShop.getCurrentUser();

  if (!user) {
    alert("Please login first!");
    window.location.href = "../login/index.html";
    return;
  }

  if (!cart || cart.length === 0) {
    alert("Your cart is empty!");
    return;
  }

  const total = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  // FakeStore prices are USD.
  // Demo conversion only. Use a backend for actual conversion.
  const USD_TO_INR = 85;

  const amount = Math.round(total * USD_TO_INR * 100);

  const options = {
    key: "rzp_test_PV1oQ0oMtgXOsq",

    amount: amount,
    currency: "INR",

    name: "MyShop",
    description: "Shopping Cart Purchase",

    prefill: {
      name: `${user.firstname} ${user.lastname}`,
      email: user.email,
    },

    theme: {
      color: "#000000",
    },

    handler: function (response) {
      console.log("Payment successful:", response);

      MeShop.saveCart([]);

      alert("Payment successful! Thank you for shopping.");

      window.location.href = "../shop/index.html";
    },
  };

  const paymentObject = new Razorpay(options);

  paymentObject.on("payment.failed", function (response) {
    console.error(response.error);

    alert("Payment failed. Please try again.");
  });

  paymentObject.open();
};
