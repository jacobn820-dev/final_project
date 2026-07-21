const greetingElement = document.getElementById("greeting");
const loadingElement = document.getElementById("loading");
const accountList = document.getElementById("accountList");

async function loadGreeting() {
    try {
        const response = await fetch("/api/greet");

        if (!response.ok) {
            throw new Error("Could not load greeting.");
        }

        const data = await response.json();
        greetingElement.textContent = data.message;
    } catch (error) {
        greetingElement.textContent = "Welcome to the dashboard!";
        console.error(error);
    }
}

async function loadItems() {
    loadingElement.textContent = "Loading accounts...";
    accountList.innerHTML = "";

    try {
        const response = await fetch("/api/items");

        if (!response.ok) {
            throw new Error("Could not load account information.");
        }

        const items = await response.json();

        if (items.length === 0) {
            loadingElement.textContent = "No accounts found.";
            return;
        }

        items.forEach((item) => {
            const listItem = document.createElement("li");
            listItem.className = "account-item";

            listItem.innerHTML = `
                <h3>${item.name}</h3>
                <p class="balance">
                    $${Number(item.balance).toLocaleString()}
                </p>
            `;

            accountList.appendChild(listItem);
        });

        loadingElement.textContent = "";
    } catch (error) {
        loadingElement.textContent = "";
        accountList.innerHTML = `
            <li class="error-message">
                Something went wrong while loading the accounts. Please try again.
            </li>
        `;

        console.error(error);
    }
}

loadGreeting();
loadItems();