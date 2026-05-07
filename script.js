const menuToggle = document.getElementById("menuToggle");
const navMenu = document.getElementById("navMenu");
const navLinks = navMenu.querySelectorAll("a");
const contactForm = document.getElementById("contactForm");
const formStatus = document.getElementById("formStatus");

menuToggle.addEventListener("click", () => {
  navMenu.classList.toggle("open");
});

navLinks.forEach((link) => {
  link.addEventListener("click", () => {
    navMenu.classList.remove("open");
  });
});

contactForm.addEventListener("submit", (event) => {
  event.preventDefault();

  if (!contactForm.checkValidity()) {
    formStatus.textContent = "입력값을 다시 확인해 주세요.";
    formStatus.style.color = "#ff9e9e";
    return;
  }

  const name = document.getElementById("name").value.trim();
  formStatus.textContent = `${name}님, 메시지가 정상적으로 전송되었습니다.`;
  formStatus.style.color = "#9fd8b6";
  contactForm.reset();
});
