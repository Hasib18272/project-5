
// Select navbar heart and coin counters
const heartCount = document.querySelector(".heart-count");
const coinCount = document.querySelector(".coin-count");

// Select all heart icons and call buttons
const heartIcons = document.querySelectorAll(".heart-icon");
const callButtons = document.querySelectorAll(".call-btn");

// Call history container and clear button
const callHistoryContainer = document.querySelector(".call-history-list");
const clearHistoryBtn = document.querySelector(".clear-history-btn");

// --- Heart Like Functionality ---
heartIcons.forEach(icon => {
  icon.addEventListener("click", () => {
    let currentHearts = parseInt(heartCount.textContent);
    currentHearts += 1;
    heartCount.textContent = currentHearts;
  });
});

// --- Call Button Functionality ---
callButtons.forEach(button => {
  button.addEventListener("click", () => {
    const card = button.closest(".card");
    const serviceName = card.querySelector(".card-title").textContent.trim();
    const serviceNumber = card.querySelector(".badge.text-2xl").textContent.trim();

    let currentCoins = parseInt(coinCount.textContent);

    // Check coin balance
    if (currentCoins < 20) {
      alert("❌ Not enough coins! You need at least 20 coins to make a call.");
      return;
    }

    // Deduct coins
    currentCoins -= 20;
    coinCount.textContent = currentCoins;

    // Alert call message
    alert(`📞 Calling ${serviceName} at ${serviceNumber}...`);

    // Add to call history
    const listItem = document.createElement("div");
    listItem.className = "flex justify-between items-center bg-gray-50 p-2 rounded-lg border";
    listItem.innerHTML = `
      <div>
        <p class="font-semibold">${serviceName}</p>
        <p class="text-sm text-gray-600">${serviceNumber}</p>
      </div>
      <span class="text-xs text-gray-500">${new Date().toLocaleTimeString()}</span>
    `;
    callHistoryContainer.prepend(listItem);
  });
});

// --- Clear Call History ---
clearHistoryBtn.addEventListener("click", () => {
  callHistoryContainer.innerHTML = "";
});
