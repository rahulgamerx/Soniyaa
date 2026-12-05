const button = document.getElementById("surpriseBtn");
const message = document.getElementById("surpriseMessage");
const layer = document.getElementById("heartsLayer");

button.addEventListener("click", () => {
  message.textContent = "Soniyaa, tumhari smile hamesha aise hi bani rahe. You are special! ❤️";
  for (let i = 0; i < 22; i++) {
    const heart = document.createElement("span");
    heart.className = "float-heart";
    heart.textContent = Math.random() > 0.5 ? "♥" : "♡";
    heart.style.left = Math.random() * 100 + "vw";
    heart.style.fontSize = (12 + Math.random() * 22) + "px";
    heart.style.animationDuration = (3 + Math.random() * 2) + "s";
    layer.appendChild(heart);
    setTimeout(() => heart.remove(), 5200);
  }
});
