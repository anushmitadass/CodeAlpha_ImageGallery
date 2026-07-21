const cards = document.querySelectorAll(".card");
const filterButtons = document.querySelectorAll(".filters button");

const lightbox = document.getElementById("lightbox");
const lightboxImg = document.getElementById("lightbox-img");
const closeBtn = document.getElementById("close");
const prevBtn = document.getElementById("prev");
const nextBtn = document.getElementById("next");
const counter = document.getElementById("counter");

let visibleImages = [];
let currentIndex = 0;

// Initialize
updateVisibleImages();

// ---------------- FILTER ----------------

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        filterButtons.forEach(btn =>
            btn.classList.remove("active")
        );

        button.classList.add("active");

        const filter = button.dataset.filter;

        cards.forEach(card => {

            if (filter === "all" || card.classList.contains(filter)) {

                card.style.display = "block";

                setTimeout(() => {

                    card.style.opacity = "1";
                    card.style.transform = "scale(1)";

                }, 100);

            }

            else {

                card.style.opacity = "0";
                card.style.transform = "scale(.8)";

                setTimeout(() => {

                    card.style.display = "none";

                }, 300);

            }

        });

        setTimeout(updateVisibleImages, 350);

    });

});

// ---------------- UPDATE IMAGES ----------------

function updateVisibleImages() {

    visibleImages = [];

    cards.forEach(card => {

        if (card.style.display !== "none") {

            visibleImages.push(card);

        }

    });

}

// ---------------- OPEN LIGHTBOX ----------------

visibleImages.forEach((card, index) => {

    card.addEventListener("click", () => {

        currentIndex = index;

        showImage();

        lightbox.style.display = "flex";

    });

});

function bindGallery() {

    updateVisibleImages();

    visibleImages.forEach((card, index) => {

        card.onclick = () => {

            currentIndex = index;

            showImage();

            lightbox.style.display = "flex";

        }

    });

}

bindGallery();

// ---------------- SHOW IMAGE ----------------

function showImage() {

    const img = visibleImages[currentIndex].querySelector("img");

    lightboxImg.src = img.src;

    counter.innerHTML = (currentIndex + 1) + " / " + visibleImages.length;

}

// ---------------- NEXT ----------------

nextBtn.onclick = () => {

    currentIndex++;

    if (currentIndex >= visibleImages.length) {

        currentIndex = 0;

    }

    showImage();

}

// ---------------- PREVIOUS ----------------

prevBtn.onclick = () => {

    currentIndex--;

    if (currentIndex < 0) {

        currentIndex = visibleImages.length - 1;

    }

    showImage();

}

// ---------------- CLOSE ----------------

closeBtn.onclick = () => {

    lightbox.style.display = "none";

}

lightbox.onclick = (e) => {

    if (e.target === lightbox) {

        lightbox.style.display = "none";

    }

}

// ---------------- KEYBOARD ----------------

document.addEventListener("keydown", (e) => {

    if (lightbox.style.display === "flex") {

        if (e.key === "ArrowRight") {

            nextBtn.click();

        }

        if (e.key === "ArrowLeft") {

            prevBtn.click();

        }

        if (e.key === "Escape") {

            closeBtn.click();

        }

    }

});

// ---------------- REBIND AFTER FILTER ----------------

filterButtons.forEach(button => {

    button.addEventListener("click", () => {

        setTimeout(bindGallery, 400);

    });

});