const yesBtn = document.getElementById("yesBtn");
const noBtn = document.getElementById("noBtn");
const message = document.getElementById("message");
const success = document.getElementById("success");

let noCount = 0;
const messages = [
  "Are you sure? 🥺",
  "Think again 😭",
  "Pleaseee? 💗",
  "You might want to press YES 👀",
  "The YES button looks better 😌",
  "Still no? 😭💔",
  "Okay now you have no choice 😈💕"
];

noBtn.addEventListener("click", () => {
  noCount++;

  const scale = 1 + noCount * 0.35;
  yesBtn.style.transform = `scale(${scale})`;

  // Make NO slowly smaller too.
  const noScale = Math.max(0.45, 1 - noCount * 0.08);
  noBtn.style.transform = `scale(${noScale})`;

  message.textContent = messages[Math.min(noCount - 1, messages.length - 1)];

  // After enough NO clicks, YES fills most of the screen.
  if (noCount >= 7) {
    yesBtn.style.position = "fixed";
    yesBtn.style.inset = "8vh 6vw";
    yesBtn.style.width = "88vw";
    yesBtn.style.height = "84vh";
    yesBtn.style.fontSize = "clamp(70px,15vw,170px)";
    yesBtn.style.transform = "none";
    yesBtn.style.zIndex = "10";
    noBtn.style.display = "none";
    message.style.display = "none";
  }
});

yesBtn.addEventListener("click", () => {
  success.classList.remove("hidden");
});
