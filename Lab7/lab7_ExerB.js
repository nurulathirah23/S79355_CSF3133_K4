
/* =====================================
   1. GET FORM ELEMENTS
   ===================================== */

// Get the registration form
const form = document.getElementById("membershipForm");

// Get all four required fields
const nameField = document.getElementById("name");
const emailField = document.getElementById("email");
const phoneField = document.getElementById("phone");
const activityField = document.getElementById("activity");

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");


/* =====================================
   2. UPDATE PROGRESS BAR
   ===================================== */

// Function to calculate form completion
function updateProgress() {

    // Store all four form fields in an array
    const fields = [
        nameField,
        emailField,
        phoneField,
        activityField
    ];

    // Count the number of completed fields
    let completedFields = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completedFields++;
        }

    });

    // Each completed field contributes 25%
    let progress = completedFields * 25;

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "% Completed";

    // Display message when all fields are completed
    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}


/* =====================================
   3. DETECT FORM FIELD CHANGES
   ===================================== */

// Get all form fields
const fields = [
    nameField,
    emailField,
    phoneField,
    activityField
];

// Update progress whenever a field changes
fields.forEach(function(field) {

    // Detect typing or clearing
    field.addEventListener("input", updateProgress);

    // Detect selection changes
    field.addEventListener("change", updateProgress);

});


/* =====================================
   4. FORM SUBMISSION
   ===================================== */

// Handle registration form submission
form.addEventListener("submit", function(event) {

    // Prevent page from refreshing
    event.preventDefault();

    // Check that all required fields are completed
    if (form.checkValidity()) {

        alert("Your KampusFit registration is successful!");

        // Clear all form fields
        form.reset();

        // Reset progress bar
        updateProgress();

    }

});
