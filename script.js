// Get elements
const button = document.getElementById("main-button");
const message = document.getElementById("message");
const achievementText = document.getElementById("achievement");
const achievementsSection = document.getElementById("achievements-section");
const achievementsListElement = document.getElementById("achievements-list");

let clickCount = 0;
let calmTimeout;
let runawayEnabled = false; // prevent multiple triggers

// Insults
const insults = [
  "Well, you had one job. 🙄🤌🏻",
  "Again? Really? 😒",
  "That button said DON'T. 😑",
  "Your self-control is inspiringly bad. 🥲",
  "You keep pressing it. Why? 👀",
  "This app is literally called Do Nothing. 😶",
  "You're making nothing happen, very aggressively. 🫠",
  "Certified Overachiever of Uselessness. 😵‍💫",
  "Thought you were stronger than this. 🧠",
  "The void is disappointed in you. 💀"
];

// Achievements
const achievementsList = {
  3: "🥉 Level 1: You Ignored Clear Instructions — Impressive Stupidity.",
  5: "🥈 Certified Button Presser — Congratulations on failing at doing nothing.",
  7: "📉 Professional Disappointment — Even the button is tired.",
  10: "🧠 Braincell Timeout Achieved — Please reboot your common sense.",
  15: "🤡 Clown Energy: You’ve become the very chaos you clicked on.",
  40: "🕹️ The Button Now Runs Away — Good luck.",
  25: "💥 Confetti Explosion of Regret",
  30: "👻 404 Motivation Not Found",
  40: "🪪 Useless Achievement Certificate — " +
      "<a href='certificate.html' target='_blank'>View Certificate</a>"
};

// Hide achievements initially
achievementsSection.style.display = "none";

// Enable runaway mode
function enableRunawayMode() {
  if (runawayEnabled) return;
  runawayEnabled = true;
  button.style.position = "absolute";
  button.addEventListener("mouseover", () => {
    button.style.left = Math.random() * 80 + "%";
    button.style.top = Math.random() * 80 + "%";
  });
}

// Calm mode after inactivity
function resetCalmModeTimer() {
  calmTimeout = setTimeout(() => {
    message.textContent = "🧘‍♂️ Wow. 10 seconds of peace. You’re growing.";
    achievementText.textContent = "";
    document.body.style.backgroundColor = "#e0f7e0";
    document.body.style.color = "#333";
  }, 10000);
}

// Confetti effect
function launchConfetti() {
  const duration = 1000;
  const end = Date.now() + duration;
  (function frame() {
    confetti({
      particleCount: 3,
      startVelocity: 20,
      spread: 360,
      ticks: 360,
      origin: { x: Math.random(), y: Math.random() - 0.2 }
    });
    if (Date.now() < end) requestAnimationFrame(frame);
  })();
}

// Fake error popup
function fakeErrorPopup() {
  alert("404 Motivation Not Found — The app is broken because of you.");
}

// Click handler
button.addEventListener("click", () => {
  clickCount++;

  clearTimeout(calmTimeout);
  resetCalmModeTimer();

  // Show insult
  const insultIndex = (clickCount - 1) % insults.length;
  message.textContent = insults[insultIndex];

  // Background change after 3 clicks
  if (clickCount === 3) {
    document.body.style.backgroundColor = "#000";
    document.body.style.color = "#fff";
  }

  // Glitch effect at 10 clicks
  if (clickCount === 10) {
    document.body.classList.add("glitch");
    setTimeout(() => document.body.classList.remove("glitch"), 2000);
  }

  // Unlock achievements
  if (achievementsList[clickCount]) {
    achievementsSection.style.display = "block";
    const li = document.createElement("li");
    li.innerHTML = achievementsList[clickCount];
    achievementsListElement.appendChild(li);

    if (clickCount === 20) enableRunawayMode();
    if (clickCount === 25) launchConfetti();
    if (clickCount === 30) fakeErrorPopup();
  }
});

// Start calm mode
resetCalmModeTimer();
