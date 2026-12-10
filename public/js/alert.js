document.addEventListener("DOMContentLoaded", () => {
  const notifications = document.querySelectorAll(".alert, .pill-toast");

  notifications.forEach((el) => {
    const dismiss = () => {
      el.classList.remove("show"); // triggers fade-out
      setTimeout(() => {
        const wrapper = el.closest(".toast-wrapper");
        el.remove(); // removes from DOM
        if (wrapper && wrapper.children.length === 0) {
          wrapper.remove();
        }
      }, 250);
    };

    // Auto-close after 3 seconds
    const timer = setTimeout(dismiss, 3000);

    // Manual close if user clicks the '×' button (.toast-close or .btn-close)
    const closeBtn = el.querySelector(".toast-close, .btn-close");
    if (closeBtn) {
      closeBtn.addEventListener("click", () => {
        clearTimeout(timer);
        dismiss();
      });
    }
  });
});