const yesButton = document.getElementById("yesButton");
const noButton = document.getElementById("noButton");
const buttonArea = document.getElementById("buttonArea");
const response = document.getElementById("response");

// Tombol "Iya" menampilkan pesan terima kasih.
yesButton.addEventListener("click", function () {
  response.textContent = "Terima kasih sudah mau menerima permintaan maafku. Aku menghargainya 💙🦄";
  yesButton.textContent = "Terima kasih! 💙";
  noButton.hidden = true;
});

// Tombol "Tidak" menghindar saat kursor mendekat atau diklik.
function moveNoButton() {
  const areaRect = buttonArea.getBoundingClientRect();
  const buttonRect = noButton.getBoundingClientRect();
  const maxX = Math.max(30, (areaRect.width - buttonRect.width) / 2);
  const x = (Math.random() * 2 - 1) * maxX;
  const y = (Math.random() * 2 - 1) * 35;
  noButton.style.transform = `translate(${x}px, ${y}px)`;
  response.textContent = "Hehe, tombolnya kabur! Coba pilih yang biru 😜";
}
noButton.addEventListener("mouseenter", moveNoButton);
noButton.addEventListener("click", function (event) {
  event.preventDefault();
  moveNoButton();
});
noButton.addEventListener("touchstart", function (event) {
  event.preventDefault();
  moveNoButton();
}, { passive: false });
