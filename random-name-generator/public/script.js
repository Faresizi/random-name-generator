const nameDisplay = document.getElementById('name-display');
const refreshBtn = document.getElementById('refresh-btn');

async function getRandomName() {
    try {
        const response = await fetch('/random-name');
        const data = await response.json();
        nameDisplay.textContent = data.name;
    } catch (error) {
        console.error("Error fetching name:", error);
        nameDisplay.textContent = "Oops! Try again.";
    }
}

// Load a random name when the page loads
getRandomName();

// Fetch a new random name when the button is clicked
refreshBtn.addEventListener('click', getRandomName);
