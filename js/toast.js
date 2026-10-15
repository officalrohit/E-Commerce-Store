export function showToast(title, description) {
  document.querySelector(".toast-title").textContent = title;
  document.querySelector(".toast-description").textContent = description;

  document.querySelector("#toastMessage").classList.add("show");

  setTimeout(() => {
    document.querySelector("#toastMessage").classList.remove("show");
  }, 3000);

  document.querySelector(".toast-close").addEventListener("click", function () {
    document.querySelector("#toastMessage").classList.remove("show");
  });
}
