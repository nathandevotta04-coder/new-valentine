
const yes = document.getElementById("yes");
const no = document.getElementById("no");
const start = document.querySelector(".start");
const final = document.querySelector(".final");
const audio = document.getElementById("audio");

no.addEventListener("mouseenter", () => {
  no.style.left = Math.random()*200 + "px";
});

no.addEventListener("click", e => {
  e.preventDefault();
  no.style.left = Math.random()*200 + "px";
});

yes.addEventListener("click", () => {
  start.style.display="none";
  final.classList.remove("hidden");
  audio.volume = 0.35;
  audio.play();
});
