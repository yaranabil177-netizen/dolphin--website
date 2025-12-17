


function openLoginModal() {
  document.getElementById("loginModal").classList.add("active");
}

function closeLoginModal() {
  document.getElementById("loginModal").classList.remove("active");
}

function closeModalOnOutsideClick(e) {
  if (e.target.classList.contains("modal-overlay")) {
    closeLoginModal();
  }
}

function handleLogin(e) {
  e.preventDefault();
  kidToast("🐬 أهلاً بيك! الدخول الحقيقي قريب 🎉");
  closeLoginModal();
}

/************
  Fun Click Effect (Stars)
***********/
document.addEventListener("click", (e) => {
  const emojis = ["⭐", "✨", "🎈", "💙", "🎉"];
  const emoji = document.createElement("span");

  emoji.innerText = emojis[Math.floor(Math.random() * emojis.length)];
  emoji.style.position = "absolute";
  emoji.style.left = e.pageX + "px";
  emoji.style.top = e.pageY + "px";
  emoji.style.fontSize = "1.5rem";
  emoji.style.pointerEvents = "none";
  emoji.style.animation = "pop 1s ease-out forwards";

  document.body.appendChild(emoji);

  setTimeout(() => {
    emoji.remove();
  }, 1000);
});

/************
  Animation Style Inject
***********/
const style = document.createElement("style");
style.innerHTML = `
@keyframes pop {
  0% { transform: scale(0); opacity: 1; }
  100% { transform: scale(2) translateY(-40px); opacity: 0; }
}
@keyframes wiggle {
  0% { transform: rotate(0); }
  25% { transform: rotate(3deg); }
  50% { transform: rotate(-3deg); }
  75% { transform: rotate(3deg); }
  100% { transform: rotate(0); }
}
@keyframes bounce {
  0% { transform: translateY(0); }
  50% { transform: translateY(-10px); }
  100% { transform: translateY(0); }
}
`;
document.head.appendChild(style);

/************
  Course Cards Interaction
***********/
document.querySelectorAll(".course-card").forEach(card => {
  card.addEventListener("mouseenter", () => {
    card.style.animation = "wiggle 0.5s";
  });
  card.addEventListener("animationend", () => {
    card.style.animation = "";
  });
});

/************
  Activities Bounce
***********/
document.querySelectorAll(".activity-card").forEach(card => {
  card.addEventListener("click", () => {
    card.style.animation = "bounce 0.5s";
    setTimeout(() => card.style.animation = "", 500);
  });
});

/************
  Dolphin Interaction
***********/
const dolphin = document.querySelector(".dolphin-animation");
if (dolphin) {
  dolphin.addEventListener("click", () => {
    dolphin.innerText = "🐬💦";
    kidToast("الدلفين بيقول: يلا نلعب ونتعلم 😄");
    setTimeout(() => dolphin.innerText = "🐬", 800);
  });
}

/************
  Stats Counter Animation
***********/
const counters = document.querySelectorAll(".stat-number");

counters.forEach(counter => {
  const target = parseInt(counter.innerText);
  let count = 0;

  const interval = setInterval(() => {
    count += Math.ceil(target / 60);
    if (count >= target) {
      counter.innerText = target + "+";
      clearInterval(interval);
    } else {
      counter.innerText = count;
    }
  }, 30);
});

/************
  Kid Toast Message
***********/
function kidToast(text) {
  const toast = document.createElement("div");
  toast.innerText = text;

  toast.style.position = "fixed";
  toast.style.bottom = "30px";
  toast.style.right = "30px";
  toast.style.background = "linear-gradient(135deg,#667eea,#764ba2)";
  toast.style.color = "#fff";
  toast.style.padding = "1rem 1.5rem";
  toast.style.borderRadius = "20px";
  toast.style.fontSize = "1rem";
  toast.style.zIndex = "3000";
  toast.style.boxShadow = "0 10px 30px rgba(0,0,0,0.3)";
  toast.style.animation = "pop 0.5s ease";

  document.body.appendChild(toast);

  setTimeout(() => toast.remove(), 2500);
}

