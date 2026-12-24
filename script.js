
let currentIndex = 0;
let images = [];

function updateImages() {
    images = Array.from(
        document.querySelectorAll(".gallery img")
    ).filter(img => img.style.display !== "none");
}

function openLightbox(img) {
    updateImages();

    currentIndex = images.indexOf(img);

    document.getElementById("lightbox").style.display = "flex";

    showImage();
}

function showImage() {
    document.getElementById("lightboxImage").src =
        images[currentIndex].src;
}

function changeImage(direction) {
    currentIndex += direction;

    if (currentIndex >= images.length) {
        currentIndex = 0;
    }

    if (currentIndex < 0) {
        currentIndex = images.length - 1;
    }

    showImage();
}

function closeLightbox() {
    document.getElementById("lightbox").style.display = "none";
}

// Category Filter

function filterImages(category) {
    let allImages = document.querySelectorAll(".gallery img");

    allImages.forEach(img => {
        if (category === "all" ||
            img.classList.contains(category)) {
            img.style.display = "block";
        } else {
            img.style.display = "none";
        }
    });
}
