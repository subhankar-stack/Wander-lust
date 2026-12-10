const avatarInput = document.getElementById("avatarInput");
  const avatarPreviewImg = document.getElementById("avatarPreviewImg");
  const avatarFallbackInitial = document.getElementById("avatarFallbackInitial");

  if (avatarInput && avatarPreviewImg) {
    avatarInput.addEventListener("change", (e) => {
      const file = e.target.files[0];
      if (file) {
        avatarPreviewImg.src = URL.createObjectURL(file);
        avatarPreviewImg.classList.remove("d-none");
        if (avatarFallbackInitial) {
          avatarFallbackInitial.classList.add("d-none");
        }
      }
    });
  }