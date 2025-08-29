// Demonstrating scope, parameters, return values, and animation triggers

// Global counter variable (global scope)
let clickCount = 0;

// Select elements
const card = document.getElementById('profileCard');
const flipBtn = document.getElementById('flipBtn');
const countDisplay = document.getElementById('clickCount');

// Add click event to flip the card
flipBtn.addEventListener('click', () => {
  card.classList.toggle('flipped'); // Trigger animation (CSS transition)
  
  // Call counter logic
  updateCounter();
});

// Function demonstrating scope, parameters, and return value
function incrementCounter(count) {
  // Local scope: inside function
  return count + 1;
}

// Function to update the counter display
function updateCounter() {
  // Use return value to update global variable
  clickCount = incrementCounter(clickCount);

  // Update text in the DOM
  countDisplay.textContent = clickCount;

  // Add animation by re-triggering keyframe
  countDisplay.style.animation = 'none'; // reset
  void countDisplay.offsetWidth;         // force reflow
  countDisplay.style.animation = 'pop 0.3s ease-in-out';
}
