// =========================================
// 1. PASSWORD VISIBILITY TOGGLE (LOGIN & SIGNUP)
// =========================================
document.addEventListener("click", (e) => {
  const toggleBtn = e.target.closest("#toggleLoginPassword, .password-toggle-btn");
  if (!toggleBtn) return;

  const wrapper = toggleBtn.closest(".password-wrapper");
  const passwordInput = wrapper
    ? wrapper.querySelector("input")
    : document.getElementById("password");

  if (!passwordInput) return;

  const isHidden = passwordInput.type === "password";
  passwordInput.type = isHidden ? "text" : "password";

  toggleBtn.innerHTML = isHidden
    ? '<i class="fa-solid fa-eye-slash" id="toggleLoginPasswordIcon"></i>'
    : '<i class="fa-solid fa-eye" id="toggleLoginPasswordIcon"></i>';

  const label = isHidden ? "Hide password" : "Show password";
  toggleBtn.setAttribute("aria-label", label);
  toggleBtn.setAttribute("title", label);
});