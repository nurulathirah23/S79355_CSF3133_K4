document.addEventListener("DOMContentLoaded", () => {
  // Cart state array: [{ name, price, qty }]
  const cart = [];

  const cartCountBadge = document.getElementById("cartCountBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const emptyCartMessage = document.getElementById("emptyCartMessage");
  const cartSummary = document.getElementById("cartSummary");
  const cartTotalPrice = document.getElementById("cartTotalPrice");
  const deliveryNote = document.getElementById("deliveryNote");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const checkoutBtn = document.getElementById("checkoutBtn");

  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const cartToast = toastEl ? bootstrap.Toast.getOrCreateInstance(toastEl, { delay: 2200 }) : null;

  // Update navbar badge and modal contents
  function renderCart() {
    const totalItems = cart.reduce((sum, item) => sum + item.qty, 0);
    const totalCost = cart.reduce((sum, item) => sum + item.price * item.qty, 0);

    if (cartCountBadge) {
      cartCountBadge.firstChild.textContent = `${totalItems} `;
    }

    if (!cartItemsList || !emptyCartMessage || !cartSummary || !cartTotalPrice) return;

    if (cart.length === 0) {
      emptyCartMessage.classList.remove("d-none");
      cartItemsList.classList.add("d-none");
      cartSummary.classList.add("d-none");
      if (deliveryNote) deliveryNote.classList.add("d-none");
      cartItemsList.innerHTML = "";
      return;
    }

    emptyCartMessage.classList.add("d-none");
    cartItemsList.classList.remove("d-none");
    cartSummary.classList.remove("d-none");

    cartItemsList.innerHTML = cart
      .map(
        (item) => `
        <li class="list-group-item d-flex justify-content-between align-items-center px-0">
          <div>
            <span class="fw-medium">${item.name}</span>
            <span class="text-muted small ms-1">&times; ${item.qty}</span>
          </div>
          <span class="fw-semibold">RM ${(item.price * item.qty).toFixed(2)}</span>
        </li>`
      )
      .join("");

    cartTotalPrice.textContent = `RM ${totalCost.toFixed(2)}`;

    if (deliveryNote) {
      if (totalCost > 100) {
        deliveryNote.classList.remove("d-none");
      } else {
        deliveryNote.classList.add("d-none");
      }
    }
  }

  // Handle "Add to Cart" button clicks
  document.querySelectorAll(".add-to-cart-btn").forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      const existing = cart.find((item) => item.name === name);
      if (existing) {
        existing.qty += 1;
      } else {
        cart.push({ name, price, qty: 1 });
      }

      renderCart();

      if (toastBody && cartToast) {
        toastBody.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to your cart.`;
        cartToast.show();
      }
    });
  });

  // Clear cart button
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Checkout button
  if (checkoutBtn) {
    checkoutBtn.addEventListener("click", () => {
      if (cart.length === 0) return;
      cart.length = 0;
      renderCart();
      const modalEl = document.getElementById("cartModal");
      const modalInstance = bootstrap.Modal.getInstance(modalEl);
      if (modalInstance) modalInstance.hide();

      if (toastBody && cartToast) {
        toastBody.textContent = "Order placed! Thank you for shopping at TechZone.";
        cartToast.show();
      }
    });
  }

  // Highlight active nav link on scroll
  const navLinks = document.querySelectorAll("#mainNav .nav-link");
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((sec) => {
      if (scrollPos >= sec.offsetTop && scrollPos < sec.offsetTop + sec.offsetHeight) {
        const id = sec.getAttribute("id");
        navLinks.forEach((link) => {
          link.classList.toggle("active", link.getAttribute("href") === `#${id}`);
        });
      }
    });
  });

  // Contact form feedback
  const contactForm = document.getElementById("contactForm");
  const contactAlert = document.getElementById("contactAlert");
  if (contactForm && contactAlert) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactAlert.classList.remove("d-none");
      contactForm.reset();
    });
  }
});