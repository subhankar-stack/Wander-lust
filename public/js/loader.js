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

// =========================================
// 5. GLOBAL LOADER FOR ALL REMAINING PAGES & FORMS
// =========================================
(() => {
  "use strict";

  const FORMS_WITH_OWN_LOADER = new Set([
    "newListingForm",
    "editListingForm",
    "avatarUploadForm",
    "avatarRemoveForm",
  ]);

  const isDedicatedLoaderVisible = () => {
    return ["listingSubmitLoader", "editSubmitLoader", "profileSwitchLoader"].some(
      (id) => {
        const el = document.getElementById(id);
        return el && !el.classList.contains("d-none");
      }
    );
  };

  let fallbackTimer = null;

  const getMessageForPath = (pathname) => {
    if (pathname === "/listings/new") {
      return ["Opening Host Studio", "Preparing listing creation form..."];
    }
    if (/^\/listings\/[^/]+\/edit/.test(pathname)) {
      return ["Loading Editor", "Fetching listing details..."];
    }
    if (/^\/listings\/[^/]+/.test(pathname)) {
      return ["Loading Stay", "Fetching photos, reviews & map..."];
    }
    if (pathname.startsWith("/listings")) {
      return ["Exploring Stays", "Discovering curated getaways..."];
    }
    if (pathname === "/login") {
      return ["Opening Login", "Preparing sign-in..."];
    }
    if (pathname === "/signup") {
      return ["Opening Sign Up", "Preparing your WanderLust account..."];
    }
    if (pathname === "/logout") {
      return ["Signing Out", "Closing your session safely..."];
    }
    return ["Loading WanderLust", "Preparing your next destination..."];
  };

  const getMessageForForm = (form) => {
    const action = form.getAttribute("action") || "";
    if (form.id === "navbarSearchForm" || action.includes("/listings")) {
      return ["Searching Stays", "Finding matching destinations..."];
    }
    if (action.includes("/reviews")) {
      return ["Posting Review", "Saving your feedback..."];
    }
    if (action.includes("_method=DELETE")) {
      return ["Deleting", "Removing item..."];
    }
    if (action.includes("/login")) {
      return ["Signing In", "Verifying your credentials..."];
    }
    if (action.includes("/signup")) {
      return ["Creating Account", "Setting up your WanderLust profile..."];
    }
    return ["Processing", "Please wait a moment..."];
  };

  const showGlobalLoader = (title, subtitle) => {
    if (isDedicatedLoaderVisible()) return;

    const loader = document.getElementById("globalPageLoader");
    if (!loader) return;

    const titleEl = document.getElementById("globalLoaderTitle");
    const subEl = document.getElementById("globalLoaderSubtitle");
    if (titleEl) titleEl.textContent = title;
    if (subEl) subEl.textContent = subtitle;

    // Close open mobile sheets or category drawer before showing overlay
    ["mobileAccountSheet", "mobileCategorySheet", "mobileSheetBackdrop", "sidebarBackdrop"].forEach(
      (id) => {
        const el = document.getElementById(id);
        if (el) el.classList.remove("show");
      }
    );
    const categoryDrawer = document.getElementById("categoryDrawer");
    if (categoryDrawer) categoryDrawer.classList.remove("open");

    loader.classList.remove("d-none");
    loader.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";

    clearTimeout(fallbackTimer);
    fallbackTimer = setTimeout(hideGlobalLoader, 15000);
  };

  const hideGlobalLoader = () => {
    clearTimeout(fallbackTimer);
    const loader = document.getElementById("globalPageLoader");
    if (loader) {
      loader.classList.add("d-none");
      loader.setAttribute("aria-hidden", "true");
    }
    if (!isDedicatedLoaderVisible()) {
      document.body.style.overflow = "";
    }
  };

  // Trigger on every internal page link (excluding /profile which uses its own loader)
  document.addEventListener("click", (e) => {
    const link = e.target.closest("a[href]");
    if (!link) return;

    if (
      e.defaultPrevented ||
      e.ctrlKey ||
      e.metaKey ||
      e.shiftKey ||
      e.altKey ||
      e.button !== 0 ||
      link.target === "_blank" ||
      link.hasAttribute("download") ||
      link.hasAttribute("data-bs-toggle") ||
      link.hasAttribute("data-no-global-loader")
    ) {
      return;
    }

    const rawHref = link.getAttribute("href");
    if (
      !rawHref ||
      rawHref.startsWith("#") ||
      rawHref.startsWith("javascript:") ||
      rawHref.startsWith("mailto:") ||
      rawHref.startsWith("tel:")
    ) {
      return;
    }

    let targetUrl;
    try {
      targetUrl = new URL(link.href, window.location.origin);
    } catch {
      return;
    }

    if (targetUrl.origin !== window.location.origin) return;
    if (targetUrl.pathname === "/profile" || targetUrl.pathname === "/profile/") return;
    if (
      targetUrl.pathname === window.location.pathname &&
      targetUrl.search === window.location.search
    ) {
      return;
    }

    const [title, subtitle] = getMessageForPath(targetUrl.pathname);
    showGlobalLoader(title, subtitle);
  });

  // Trigger on every remaining valid form submission
  document.addEventListener("submit", (e) => {
    const form = e.target;
    if (!(form instanceof HTMLFormElement) || e.defaultPrevented) return;
    if (
      FORMS_WITH_OWN_LOADER.has(form.id) ||
      form.hasAttribute("data-no-global-loader")
    ) {
      return;
    }

    if (!form.checkValidity()) return;

    const [title, subtitle] = getMessageForForm(form);
    showGlobalLoader(title, subtitle);
  });

  // Reset on browser Back/Forward navigation
  window.addEventListener("pageshow", hideGlobalLoader);
})();