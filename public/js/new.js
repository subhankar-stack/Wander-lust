// Validate that at least one category checkbox is checked on submit
const newListingForm = document.getElementById("newListingForm");
const categoryCheckboxes = document.querySelectorAll(".category-checkbox");
const categoryError = document.getElementById("categoryErrorFeedback");

if (newListingForm && categoryCheckboxes.length > 0) {
    const validateCategories = () => {
        const anyChecked = Array.from(categoryCheckboxes).some((cb) => cb.checked);
        if (categoryError) {
            categoryError.classList.toggle("d-none", anyChecked);
            categoryError.classList.toggle("d-block", !anyChecked);
        }
        return anyChecked;
    };

    categoryCheckboxes.forEach((cb) => cb.addEventListener("change", validateCategories));

    newListingForm.addEventListener("submit", (e) => {
        if (!validateCategories()) {
            e.preventDefault();
            e.stopPropagation();
        }
    });
}