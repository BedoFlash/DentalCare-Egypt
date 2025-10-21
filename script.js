// 🦷 المنتجات
const products = [
  { id: 1, name: "Diagnostic kit", price: 75, image: "Diagnostic kit.jpeg" },
  { id: 2, name: "COXO High Speed Contra", price: 95, image: "COXO High Speed Contra.jpeg" },
  { id: 3, name: "Rotary Files", price: 210, image: "Rotary Files.jpg" },
  { id: 4, name: "Round Bur", price: 130, image: "Round Bur.jpeg" },
  { id: 5, name: "Apex Locator", price: 980, image: "Apex Locator.jpeg" },
  { id: 6, name: "Sectional Matrix", price: 250, image: "Sectional Matrix.jpeg" },
  { id: 7, name: "W8A Clamp", price: 115, image: "W8A Clamp.jpeg" },
  { id: 8, name: "Lower Molar Forceps", price: 180, image: "Lower Molar Forceps.jpeg" },
  { id: 9, name: "Composite Kit", price: 300, image: "Composite Kit.jpeg" },
  { id: 10, name: "Light Cure", price: 270, image: "Light Cure.jpeg" }
];

// 🛒 تحميل السلة من LocalStorage
let cart = JSON.parse(localStorage.getItem("cart")) || [];

if (window.location.pathname.includes("checkout.html")) {
  const checkoutContainer = document.getElementById("checkout-container");
  const totalAmount = document.getElementById("total-amount");
  const checkoutBtn = document.getElementById("checkout-btn");

  // عرض السلة
  function renderCart() {
    checkoutContainer.innerHTML = "";

    if (cart.length === 0) {
      checkoutContainer.innerHTML = "<p>Your cart is empty.</p>";
      totalAmount.textContent = "Total: EGP 0";
      return;
    }

    let total = 0;

    cart.forEach((item, index) => {
      if (!item.quantity) item.quantity = 1;

      const div = document.createElement("div");
      div.classList.add("cart-item", "animate__animated", "animate__fadeInUp");
      div.innerHTML = `
        <img src="${item.image}" alt="${item.name}">
        <span class="name">${item.name}</span>
        <span class="price">EGP ${item.price}</span>
        <div class="quantity-controls">
          <button class="decrease" data-index="${index}">−</button>
          <span class="quantity">${item.quantity}</span>
          <button class="increase" data-index="${index}">+</button>
        </div>
        <button class="remove" data-index="${index}">🗑</button>
      `;
      checkoutContainer.appendChild(div);
      total += item.price * item.quantity;
    });

    totalAmount.textContent = `Total: EGP ${total}`;
  }

  renderCart();

  // التحكم بالأزرار
  checkoutContainer.addEventListener("click", (e) => {
    const index = e.target.getAttribute("data-index");

    if (e.target.classList.contains("increase")) {
      cart[index].quantity++;
      buttonFlash(e.target);
    } else if (e.target.classList.contains("decrease")) {
      if (cart[index].quantity > 1) {
        cart[index].quantity--;
        buttonFlash(e.target);
      }
    } else if (e.target.classList.contains("remove")) {
      removeAnimation(e.target.closest(".cart-item"));
      setTimeout(() => {
        cart.splice(index, 1);
        localStorage.setItem("cart", JSON.stringify(cart));
        renderCart();
      }, 400);
      return;
    }

    localStorage.setItem("cart", JSON.stringify(cart));
    renderCart();
  });

  // 💳 زر Checkout
  checkoutBtn.addEventListener("click", () => {
    if (cart.length === 0) {
      Swal.fire({
        icon: "warning",
        title: "Your cart is empty!",
        background: "#0b1e3b",
        color: "#c0d6e4",
        confirmButtonColor: "#00bfff"
      });
      return;
    }

    Swal.fire({
      icon: "success",
      title: "Thank you for your purchase!",
      text: "Your order has been placed successfully.",
      background: "#0b1e3b",
      color: "#c0d6e4",
      confirmButtonColor: "#00bfff",
      showClass: { popup: "animate__animated animate__zoomIn" },
      hideClass: { popup: "animate__animated animate__fadeOutUp" }
    });

    cart = [];
    localStorage.removeItem("cart");
    renderCart();
  });

  // ✨ تأثير بسيط عند الضغط على + و -
  function buttonFlash(button) {
    button.classList.add("flash");
    setTimeout(() => button.classList.remove("flash"), 200);
  }

  // 🗑 أنيميشن حذف
  function removeAnimation(item) {
    item.classList.add("animate__animated", "animate__fadeOut");
  }
}