const welcomeScreen = document.getElementById("welcomeScreen");
const questionScreen = document.getElementById("questionScreen");
const responseScreen = document.getElementById("responseScreen");
const apologyScreen = document.getElementById("apologyScreen");
const happyScreen = document.getElementById("happyScreen");

const nameModal = document.getElementById("nameModal");
const nameInput = document.getElementById("nameInput");
const nameSubmit = document.getElementById("nameSubmit");
const nameError = document.getElementById("nameError");

const responseEmoji = document.getElementById("responseEmoji");
const responseTitle = document.getElementById("responseTitle");
const responseText = document.getElementById("responseText");

const noBtn = document.getElementById("noBtn");
const yesBtn = document.getElementById("yesBtn");
const noHint = document.getElementById("noHint");
const confetti = document.getElementById("confetti");

const allowedNames = ["pragya", "jaan", "dusky"];

function showOnly(screen) {
  [welcomeScreen, questionScreen, responseScreen, apologyScreen, happyScreen]
    .forEach(el => el.classList.add("hidden"));
  screen.classList.remove("hidden");
}

document.getElementById("enterBtn").addEventListener("click", () => {
  nameModal.classList.remove("hidden");
  nameInput.focus();
});

function checkName() {
  const name = nameInput.value.trim().toLowerCase();

  if (allowedNames.includes(name)) {
    nameModal.classList.add("hidden");
    showOnly(questionScreen);
    nameInput.value = "";
    nameError.textContent = "";
  } else {
    nameError.textContent = "Hmm... this website is only for someone special ❤️";
    nameInput.select();
  }
}

nameSubmit.addEventListener("click", checkName);

nameInput.addEventListener("keydown", (event) => {
  if (event.key === "Enter") checkName();
});

document.querySelectorAll(".choice-btn").forEach(button => {
  button.addEventListener("click", () => {
    const choice = button.dataset.choice;

    if (choice === "thodu") {
      responseEmoji.textContent = "🥰";
      responseTitle.textContent = "Bas thodu sa? 😌❤️";
      responseText.textContent =
        "Awww... toh ek choti si smile toh banti hai. Gussa officially 10% allowed hai. 😂💕";
      showOnly(responseScreen);
    }

    if (choice === "ok") {
      responseEmoji.textContent = "🥺👉👈";
      responseTitle.textContent = "Ok ok... samajh gaya! 😭";
      responseText.textContent =
        "Sorry! Ab manaane ki duty meri. Ek virtual hug, ek cute smile aur zero arguments. 🤗❤️";
      showOnly(responseScreen);
    }

    if (choice === "high") {
      showOnly(apologyScreen);
      resetNoButton();
    }
  });
});

document.getElementById("backBtn").addEventListener("click", () => {
  showOnly(questionScreen);
});

function moveNoButton() {
  const padding = 18;
  const btnWidth = noBtn.offsetWidth || 100;
  const btnHeight = noBtn.offsetHeight || 48;

  const maxX = Math.max(padding, window.innerWidth - btnWidth - padding);
  const maxY = Math.max(padding, window.innerHeight - btnHeight - padding);

  const x = Math.random() * (maxX - padding) + padding;
  const y = Math.random() * (maxY - padding) + padding;

  noBtn.style.left = `${x}px`;
  noBtn.style.top = `${y}px`;
  noBtn.style.transform = `rotate(${Math.random() * 12 - 6}deg)`;

  noHint.textContent = "Hehe 😏 Try again... you can't catch it!";
}

["mouseenter", "pointerdown", "touchstart"].forEach(eventName => {
  noBtn.addEventListener(eventName, (event) => {
    event.preventDefault();
    moveNoButton();
  }, { passive: false });
});

function resetNoButton() {
  noBtn.style.left = "50%";
  noBtn.style.top = "auto";
  noBtn.style.bottom = "35%";
  noBtn.style.transform = "translateX(85px)";
  noHint.textContent = 'Try clicking "Nahi" if you dare 😏';
}

yesBtn.addEventListener("click", () => {
  showOnly(happyScreen);
  createConfetti();
});

document.getElementById("restartBtn").addEventListener("click", () => {
  showOnly(questionScreen);
});

function createConfetti() {
  confetti.innerHTML = "";
  const symbols = ["❤️", "💕", "💖", "✨", "🥰", "💗"];

  for (let i = 0; i < 55; i++) {
    const span = document.createElement("span");
    span.textContent = symbols[Math.floor(Math.random() * symbols.length)];
    span.style.left = `${Math.random() * 100}%`;
    span.style.animationDelay = `${Math.random() * .8}s`;
    span.style.fontSize = `${14 + Math.random() * 18}px`;
    confetti.appendChild(span);
  }

  setTimeout(() => {
    confetti.innerHTML = "";
  }, 3500);
}

window.addEventListener("resize", () => {
  if (!apologyScreen.classList.contains("hidden")) resetNoButton();
});
