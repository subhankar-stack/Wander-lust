(() => {
    const passwordInput = document.getElementById("password");
    const toggleBtn = document.getElementById("toggleLoginPassword");
    const toggleIcon = document.getElementById("toggleLoginPasswordIcon");

    if (passwordInput && toggleBtn && toggleIcon) {
        toggleBtn.addEventListener("click", () => {
            const isHidden = passwordInput.type === "password";
            passwordInput.type = isHidden ? "text" : "password";

            toggleIcon.classList.toggle("fa-eye", !isHidden);
            toggleIcon.classList.toggle("fa-eye-slash", isHidden);

            const label = isHidden ? "Hide password" : "Show password";
            toggleBtn.setAttribute("aria-label", label);
            toggleBtn.setAttribute("title", label);
        });
    }
})();