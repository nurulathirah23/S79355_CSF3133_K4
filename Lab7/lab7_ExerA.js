
/* =============================
   1. Automatic Slideshow
   ============================= */
let slideIndex = 0;

function showSlides() {
  const slides = document.getElementsByClassName("slide");

  for (let i = 0; i < slides.length; i++) {
    slides[i].style.display = "none";
  }

  // Increment slide index and loop back to 1
  slideIndex++;
  if (slideIndex > slides.length) {
    slideIndex = 1;
  }

  slides[slideIndex - 1].style.display = "block";

  // Switch slide every 3 seconds
  setTimeout(showSlides, 3000);
}

showSlides();

/* =========================================
   2. Volunteer Registration Progress Bar
   ========================================= */
let progress = 0;
const bar = document.getElementById("bar");
const joinBtn = document.getElementById("join");
const resetBtn = document.getElementById("reset");
const fullMessage = document.getElementById("full-message");

joinBtn.addEventListener("click", function () {
  if (progress < 100) {
    progress += 10;
    bar.style.width = progress + "%";
    bar.textContent = progress + "%";
  }

  // Disable Join button and show message when full
  if (progress === 100) {
    fullMessage.textContent = "Registration full!";
    joinBtn.disabled = true;
  }
});

// Reset progress back to 0%
resetBtn.addEventListener("click", function () {
  progress = 0;
  bar.style.width = "0%";
  bar.textContent = "0%";
  fullMessage.textContent = "";
  joinBtn.disabled = false;
});

/* ==============================
   3. Collapsible FAQ Items
   ============================== */
const collapsibles = document.querySelectorAll(".collapsible");

collapsibles.forEach(function (btn) {
  btn.addEventListener("click", function () {

    const panel = btn.nextElementSibling;

    if (panel.style.display === "block") {
      panel.style.display = "none";
    } else {
      panel.style.display = "block";
    }
  });
});
