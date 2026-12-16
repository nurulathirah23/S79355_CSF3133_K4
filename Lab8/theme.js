document.addEventListener("DOMContentLoaded", () => {
  // 1. Dynamic Footer Copyright Year
  const yearEl = document.getElementById("currentYear");
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Close Mobile Navbar Automatically After Clicking a Nav Link
  const navbarCollapse = document.getElementById("navbarNav");
  const navLinks = document.querySelectorAll("#mainNav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // 3. Highlight Active Nav Link Based on Scroll Position
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    const scrollPos = window.scrollY + 120;
    sections.forEach((section) => {
      const top = section.offsetTop;
      const height = section.offsetHeight;
      const id = section.getAttribute("id");

      if (scrollPos >= top && scrollPos < top + height) {
        navLinks.forEach((link) => {
          link.classList.remove("active");
          if (link.getAttribute("href") === `#${id}`) {
            link.classList.add("active");
          }
        });
      }
    });
  });

  // 4. Room Select when clicking "Book" button
  const roomSelect = document.getElementById("roomType");
  document.querySelectorAll(".book-room-btn").forEach((btn) => {
    btn.addEventListener("click", () => {
      const selectedRoom = btn.getAttribute("data-room");
      if (roomSelect && selectedRoom) {
        roomSelect.value = selectedRoom;
      }
    });
  });

  // 5. Handle "Claim Offer" inside Today's Offer Modal
  const claimOfferBtn = document.getElementById("claimOfferBtn");
  const offerModalEl = document.getElementById("offerModal");
  const specialRequest = document.getElementById("specialRequest");

  if (claimOfferBtn && offerModalEl) {
    claimOfferBtn.addEventListener("click", () => {
      const modalInstance = bootstrap.Modal.getInstance(offerModalEl);
      if (modalInstance) {
        modalInstance.hide();
      }
      if (roomSelect) {
        roomSelect.value = "Sea View Deluxe";
      }
      if (specialRequest && !specialRequest.value.includes("PERMAI20")) {
        specialRequest.value = "Promo Code: PERMAI20 (20% OFF Sea View Deluxe)";
      }
    });
  }

  // 6. Bootstrap Form Validation & Success Alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");
  const closeSuccessAlert = document.getElementById("closeSuccessAlert");

  if (closeSuccessAlert && successAlert) {
    closeSuccessAlert.addEventListener("click", () => {
      successAlert.classList.remove("show");
      successAlert.classList.add("d-none");
    });
  }

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        // Show success alert
        if (successAlert) {
          successAlert.classList.remove("d-none");
          successAlert.classList.add("show");
          successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
        }

        // Reset form state
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
      } else {
        bookingForm.classList.add("was-validated");
      }
    });
  }
});