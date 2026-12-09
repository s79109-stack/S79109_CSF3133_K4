
// Automatic Slideshow
let slideIndex = 0;

function showSlides() {

    // Get all slideshow elements
    let slides = document.getElementsByClassName("slide");

    // Hide all slides
    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    // Move to the next slide
    slideIndex++;

    // Reset index when reaching the last slide
    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    // Display current slide
    slides[slideIndex - 1].style.display = "block";

    // Change slide every 3 seconds
    setTimeout(showSlides, 3000);
}

// Start slideshow
showSlides();


// Volunteer Registration Progress
let progress = 0;

// Get HTML elements
const joinButton = document.getElementById("join");
const resetButton = document.getElementById("reset");
const progressBar = document.getElementById("bar");
const percentage = document.getElementById("percentage");
const message = document.getElementById("message");

// Join as Volunteer Button
joinButton.addEventListener("click", function () {

    // Increase progress by 10%
    if (progress < 100) {
        progress += 10;
    }

    // Update progress bar and percentage
    progressBar.style.width = progress + "%";
    percentage.textContent = progress + "%";

    // Check if registration is full
    if (progress === 100) {
        message.textContent = "Registration full!";
        joinButton.disabled = true;
    }

});


// Reset Button
resetButton.addEventListener("click", function () {

    // Reset progress to zero
    progress = 0;

    progressBar.style.width = "0%";
    percentage.textContent = "0%";

    // Clear registration message
    message.textContent = "";

    // Enable Join button again
    joinButton.disabled = false;

});


// FAQ Section
const buttons = document.querySelectorAll(".collapsible");

// Add independent click event to each FAQ
buttons.forEach(function (button) {

    button.addEventListener("click", function () {

        // Get the content belonging to this button
        const panel = button.nextElementSibling;

        // Open or close the selected FAQ
        if (panel.style.display === "block") {
            panel.style.display = "none";
        } else {
            panel.style.display = "block";
        }

    });

});
