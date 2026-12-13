const direct = document.querySelector("#direct");
const gift = document.querySelector("#gift");

const rekening = document.querySelector("#rekening");
const sendgift = document.querySelector("#sendgift");

direct.addEventListener("click", function () {
  direct.classList.add("active");
  gift.classList.remove("active");

  rekening.style.display = "block";
  sendgift.style.display = "none";
});

gift.addEventListener("click", function () {
  gift.classList.add("active");
  direct.classList.remove("active");

  sendgift.style.display = "block";
  rekening.style.display = "none";
});