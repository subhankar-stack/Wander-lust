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

// =========================================
// 2. PROFILE ROUTE SWITCH LOADER (EVENT DELEGATION)
// =========================================
const showProfileLoader = (title, subtitle) => {
  const loader = document.getElementById("profileSwitchLoader");
  if (!loader) return;

  const titleEl = document.getElementById("profileLoaderTitle");
  const subEl = document.getElementById("profileLoaderSubtitle");
  if (titleEl && title) titleEl.textContent = title;
  if (subEl && subtitle) subEl.textContent = subtitle;

  // Close mobile bottom account sheet if open
  const mobileSheet = document.getElementById("mobileAccountSheet");
  const mobileBackdrop = document.getElementById("mobileSheetBackdrop");
  if (mobileSheet) mobileSheet.classList.remove("show");
  if (mobileBackdrop) mobileBackdrop.classList.remove("show");

  loader.classList.remove("d-none");
  loader.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
};

document.addEventListener("click", (e) => {
  const profileLink = e.target.closest('a[href="/profile"], a[href="/profile/"]');
  if (!profileLink) return;

  if (
    e.ctrlKey ||
    e.metaKey ||
    e.shiftKey ||
    e.button !== 0 ||
    window.location.pathname === "/profile"
  ) {
    return;
  }

  showProfileLoader("Loading Profile", "Fetching your account & hosted stays...");
});

// =========================================
// 3. LIVE AVATAR PREVIEW ON FILE SELECT
// =========================================
document.addEventListener("change", (e) => {
  if (e.target.id !== "avatarInput") return;

  const file = e.target.files && e.target.files[0];
  const avatarPreviewImg = document.getElementById("avatarPreviewImg");
  const avatarFallback = document.getElementById("avatarFallbackInitial");

  if (!file || !avatarPreviewImg) return;

  avatarPreviewImg.src = URL.createObjectURL(file);
  avatarPreviewImg.classList.remove("d-none");
  if (avatarFallback) avatarFallback.classList.add("d-none");
});

// =========================================
// 4. LISTING & PROFILE FORM VALIDATION + LOADER
// =========================================
(() => {
  "use strict";

  const managedForms = [
    {
      formId: "newListingForm",
      checkboxSelector: ".category-checkbox",
      errorId: "categoryErrorFeedback",
      loaderId: "listingSubmitLoader",
      btnId: "addListingSubmitBtn",
      loadingText: "Publishing...",
      defaultBtnHTML: '<i class="fa-solid fa-plus"></i> Add Listing',
    },
    {
      formId: "editListingForm",
      checkboxSelector: ".edit-category-checkbox",
      errorId: "editCategoryErrorFeedback",
      loaderId: "editSubmitLoader",
      btnId: "editListingSubmitBtn",
      loadingText: "Saving...",
      defaultBtnHTML: '<i class="fa-solid fa-check me-1"></i> Save Changes',
    },
    {
      formId: "avatarUploadForm",
      checkboxSelector: null,
      errorId: null,
      loaderId: "profileSwitchLoader",
      btnId: "saveAvatarBtn",
      loadingText: "Uploading...",
      defaultBtnHTML: '<i class="fa-solid fa-cloud-arrow-up"></i> Save Photo',
      loaderTitle: "Uploading Photo",
      loaderSubtitle: "Updating your profile picture...",
    },
    {
      formId: "avatarRemoveForm",
      checkboxSelector: null,
      errorId: null,
      loaderId: "profileSwitchLoader",
      btnId: "removeAvatarBtn",
      loadingText: "Removing...",
      defaultBtnHTML: '<i class="fa-solid fa-trash-can"></i> Remove Photo',
      loaderTitle: "Removing Photo",
      loaderSubtitle: "Restoring your default avatar...",
    },
  ];

  const initForms = () => {
    managedForms.forEach((config) => {
      const form = document.getElementById(config.formId);
      if (!form || form.dataset.loaderBound === "true") return;
      form.dataset.loaderBound = "true";

      const categoryCheckboxes = config.checkboxSelector
        ? form.querySelectorAll(config.checkboxSelector)
        : [];
      const categoryError = config.errorId
        ? document.getElementById(config.errorId)
        : null;
      const submitBtn = document.getElementById(config.btnId);

      const validateCategories = () => {
        if (categoryCheckboxes.length === 0) return true;
        const anyChecked = Array.from(categoryCheckboxes).some((cb) => cb.checked);
        if (categoryError) {
          categoryError.classList.toggle("d-none", anyChecked);
          categoryError.classList.toggle("d-block", !anyChecked);
        }
        return anyChecked;
      };

      categoryCheckboxes.forEach((cb) =>
        cb.addEventListener("change", validateCategories)
      );

      form.addEventListener("submit", (e) => {
        const categoriesValid = validateCategories();
        const formValid = form.checkValidity();

        if (!categoriesValid || !formValid) {
          e.preventDefault();
          e.stopPropagation();
          form.classList.add("was-validated");
          return;
        }

        if (config.loaderId === "profileSwitchLoader") {
          showProfileLoader(config.loaderTitle, config.loaderSubtitle);
        } else {
          const submitLoader = document.getElementById(config.loaderId);
          if (submitLoader) {
            submitLoader.classList.remove("d-none");
            submitLoader.setAttribute("aria-hidden", "false");
            document.body.style.overflow = "hidden";
          }
        }

        if (submitBtn) {
          submitBtn.disabled = true;
          submitBtn.innerHTML = `<span class="spinner-border spinner-border-sm me-2" role="status" aria-hidden="true"></span>${config.loadingText}`;
        }
      });
    });

    // Standard Bootstrap validation for remaining forms
    const handledIds = new Set(managedForms.map((f) => f.formId));
    document.querySelectorAll(".needs-validation").forEach((form) => {
      if (handledIds.has(form.id) || form.dataset.validationBound === "true") return;
      form.dataset.validationBound = "true";

      form.addEventListener(
        "submit",
        (event) => {
          if (!form.checkValidity()) {
            event.preventDefault();
            event.stopPropagation();
          }
          form.classList.add("was-validated");
        },
        false
      );
    });
  };

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", initForms);
  } else {
    initForms();
  }

  // Reset loaders if user navigates back via browser Back button
  window.addEventListener("pageshow", () => {
    ["profileSwitchLoader", "listingSubmitLoader", "editSubmitLoader"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) {
          el.classList.add("d-none");
          el.setAttribute("aria-hidden", "true");
        }
      }
    );
    document.body.style.overflow = "";

    managedForms.forEach((config) => {
      const btn = document.getElementById(config.btnId);
      if (btn) {
        btn.disabled = false;
        btn.innerHTML = config.defaultBtnHTML;
      }
    });
  });
})();