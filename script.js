// Set your target countdown date here (Format: YYYY-MM-DDTHH:MM:SS)
const targetDateString = "2027-03-19T00:00:00"; 
const targetDate = new Date(targetDateString).getTime();

function updateCountdown() {
    const now = new Date().getTime();
    const difference = targetDate - now;

    // If the countdown is over
    if (difference <= 0) {
        document.getElementById("days").textContent = "0";
        document.getElementById("hours").textContent = "00";
        document.getElementById("minutes").textContent = "00";
        document.getElementById("seconds").textContent = "00";
        clearInterval(timerInterval);
        return;
    }

    // Time calculations for days, hours, minutes, and seconds
    const days = Math.floor(difference / (1000 * 60 * 60 * 24));
    const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((difference % (1000 * 60)) / 1000);

    // Update HTML elements and pad single digits with leading zeros
    document.getElementById("days").textContent = days;
    document.getElementById("hours").textContent = String(hours).padStart(2, '0');
    document.getElementById("minutes").textContent = String(minutes).padStart(2, '0');
    document.getElementById("seconds").textContent = String(seconds).padStart(2, '0');
}

// Run the countdown immediately on load
updateCountdown();

// Refresh the numbers every single second (1000ms)
const timerInterval = setInterval(updateCountdown, 1000);
