
// Get the membership form
const form = document.getElementById("membershipForm");

// Get progress bar elements
const progressBar = document.getElementById("progressBar");
const progressText = document.getElementById("progressText");
const progressMessage = document.getElementById("progressMessage");

// Get all required form fields
const fields = form.querySelectorAll("input, select");

// Function to update form progress
function updateProgress() {

    // Count completed fields
    let completed = 0;

    fields.forEach(function(field) {

        if (field.value.trim() !== "") {
            completed++;
        }

    });

    // Calculate progress percentage
    let progress = (completed / fields.length) * 100;

    // Update progress bar width
    progressBar.style.width = progress + "%";

    // Display percentage
    progressText.textContent = progress + "%";

    // Display message when all fields are completed
    if (progress === 100) {

        progressMessage.textContent = "Ready to submit!";

    } else {

        progressMessage.textContent = "";

    }

}

// Add event listeners to all form fields
fields.forEach(function(field) {

    // Update progress when user types
    field.addEventListener("input", updateProgress);

    // Update progress when user selects an option
    field.addEventListener("change", updateProgress);

});

// Handle form submission
form.addEventListener("submit", function(event) {

    // Prevent default form submission
    event.preventDefault();

    // Check whether all fields are valid
    if (form.checkValidity()) {

        alert("Thank you! Your registration is completed.");

    }

});
