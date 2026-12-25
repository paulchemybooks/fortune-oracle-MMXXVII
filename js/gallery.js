const galleryItems = document.querySelectorAll(".gallery-item");
const lightbox = document.getElementById("gallery-lightbox");
const modalContent = document.getElementById("gallery-modal-content");
const modalTitle = document.getElementById("gallery-modal-title");
const closeButton = document.getElementById("gallery-close");

function openGallery(item) {
  const artwork = item.querySelector(".gallery-art").cloneNode(true);

  modalContent.replaceChildren(artwork);
  modalTitle.textContent = item.dataset.title;

  lightbox.classList.add("active");
  lightbox.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
}

function closeGallery() {
  lightbox.classList.remove("active");
  lightbox.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

galleryItems.forEach(item => {
  item.addEventListener("click", () => openGallery(item));
});

closeButton.addEventListener("click", closeGallery);

lightbox.addEventListener("click", event => {
  if (event.target === lightbox) {
    closeGallery();
  }
});

document.addEventListener("keydown", event => {
  if (event.key === "Escape") {
    closeGallery();
  }
});