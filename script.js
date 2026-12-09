
const nameInput = document.getElementById("nameInput");
const generateBtn = document.getElementById("generateBtn");
const tree = document.getElementById("tree");

let typingSession = 0;
let isMusicPlaying = false;

// Delay helper
const sleep = (ms) =>
    new Promise((resolve) => setTimeout(resolve, ms));

// Typewriter effect
async function typeText(element, text, session) {
    const characters = Array.from(text);
    const textElement = document.createElement("span");
    const cursor = document.createElement("span");

    textElement.className = "typed-text";
    cursor.className = "typing-cursor";

    element.appendChild(textElement);
    element.appendChild(cursor);

    for (const char of characters) {
        if (session !== typingSession) return;

        textElement.textContent += char;

        await sleep(100);
    }

    cursor.remove();
}

// Generate Christmas tree
async function generateTree(name) {
    const session = ++typingSession;

    tree.innerHTML = "";

    if (!name.trim()) {
        alert("Vui lòng nhập tên trước nhé!");
        return;
    }

    const characters = Array.from(name);

    // Star
    const star = document.createElement("div");
    star.className = "star";
    star.textContent = "★";
    tree.appendChild(star);

    await sleep(500);

    // Generate each row
    let currentText = "";

    for (const char of Array.from(name)) {
        if (session !== typingSession) return;

        currentText += char;

        // Không tạo dòng riêng cho dấu cách
        if (char === " ") continue;

        const row = document.createElement("div");
        row.className = "tree-row";

        tree.appendChild(row);

        await typeText(row, currentText, session);

        await sleep(200);
    }

    if (session !== typingSession) return;

    // Tree trunk
    const trunk = document.createElement("div");
    trunk.className = "trunk";
    tree.appendChild(trunk);

    // Snow base
    const base = document.createElement("div");
    base.className = "tree-base";
    tree.appendChild(base);

    // Christmas gifts
    const gifts = document.createElement("div");
    gifts.className = "gifts";

    for (let i = 0; i < 3; i++) {
        const gift = document.createElement("div");
        gift.className = "gift";

        const ribbon = document.createElement("div");
        ribbon.className = "gift-ribbon";

        gift.appendChild(ribbon);
        gifts.appendChild(gift);
    }

    tree.appendChild(gifts);
}

// Generate button
generateBtn.addEventListener("click", () => {
    generateTree(nameInput.value);
});

// Press Enter to generate
nameInput.addEventListener("keydown", (event) => {
    if (event.key === "Enter") {
        generateTree(nameInput.value);
    }
});

// Snow effect
function createSnow() {
    const snowContainer = document.getElementById("snow");

    for (let i = 0; i < 45; i++) {
        const snowflake = document.createElement("div");

        snowflake.className = "snowflake";
        snowflake.textContent = "❄";

        snowflake.style.left = `${Math.random() * 100}%`;
        snowflake.style.fontSize = `${Math.random() * 12 + 8}px`;
        snowflake.style.animationDuration = `${Math.random() * 8 + 5}s`;
        snowflake.style.animationDelay = `${Math.random() * 10}s`;

        snowContainer.appendChild(snowflake);
    }
}

// Automatically start music when generating tree
generateBtn.addEventListener("click", async () => {
    if (!isMusicPlaying) {
        try {
            await christmasMusic.play();
            isMusicPlaying = true;
            musicBtn.textContent = "🔇 Tắt nhạc Noel";
        } catch (error) {
            console.error("Không thể phát nhạc:", error);
        }
    }
});


async function typeChristmasTitle() {
    const title = document.querySelector(".christmas-text");
    const cursor = document.querySelector(".title-cursor");

    const text = "MERRY CHRISTMAS Quỳnh Lê";

    title.textContent = "";
    cursor.style.display = "inline-block";

    for (const char of text) {
        title.textContent += char;
        await sleep(150);
    }

    cursor.style.display = "none";
}

typeChristmasTitle();

createSnow();