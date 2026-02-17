const passwordInput = document.getElementById("password");
const eyeIcon = document.getElementById("eyeicon");

eyeIcon.addEventListener("click", () => {
  const isPassword = passwordInput.type === "password";

  passwordInput.type = isPassword ? "text" : "password";
  eyeIcon.src = isPassword ? "eye-open.png" : "eye-close.png";
});
