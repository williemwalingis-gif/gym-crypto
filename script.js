
document.addEventListener("DOMContentLoaded", () => {
  // ELEMENTS
  const toast = document.getElementById("toast");
  const roomSelect = document.getElementById("roomSelect");
  const bookingPrice = document.querySelector(".booking-price");
  const summaryRoom = document.getElementById("summaryRoom");
  const summaryPrice = document.getElementById("summaryPrice");
  const moveInDate = document.getElementById("moveInDate");

  const bookingModal = document.getElementById("bookingModal");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const photoCounter = document.getElementById("photoCounter");

  let currentPhoto = 0;
  let toastTimer;

  // HELPERS
  function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(Number(value));
  }

  function showToast(message) {
    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  function openModal(modal) {
    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");
    document.body.style.overflow = "hidden";
  }

  function closeModal(modal) {
    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    if (
      !bookingModal.classList.contains("active") &&
      !lightbox.classList.contains("active")
    ) {
      document.body.style.overflow = "";
    }
  }

  // PHOTO GALLERY
  const photoButtons = Array.from(
    document.querySelectorAll(".photo-button")
  );

  const photos = photoButtons.map(button => {
    const image = button.querySelector("img");
    return {
      src: image.src,
      alt: image.alt
    };
  });

  function showPhoto(index) {
    currentPhoto = (index + photos.length) % photos.length;

    lightboxImage.src = photos[currentPhoto].src;
    lightboxImage.alt = photos[currentPhoto].alt;

    photoCounter.textContent =
      `${currentPhoto + 1} / ${photos.length}`;
  }

  function openLightbox(index) {
    showPhoto(index);
    openModal(lightbox);
  }

  photoButtons.forEach((button, index) => {
    button.addEventListener("click", () => {
      openLightbox(index);
    });
  });

  document.getElementById("lightboxClose").addEventListener("click", () => {
    closeModal(lightbox);
  });

  document.getElementById("prevPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto - 1);
  });

  document.getElementById("nextPhoto").addEventListener("click", () => {
    showPhoto(currentPhoto + 1);
  });

  lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeModal(lightbox);
    }
  });

  // ROOM SELECTION
  function updateRoom() {
    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const price = Number(roomSelect.value);
    const roomName = selectedOption.dataset.room;

    summaryRoom.textContent = roomName;
    summaryPrice.textContent = formatRupiah(price);
    bookingPrice.innerHTML =
      `${formatRupiah(price)}<span> / bulan</span>`;
  }

  roomSelect.addEventListener("change", updateRoom);

  document.querySelectorAll(".choose-room").forEach(button => {
    button.addEventListener("click", () => {
      const roomName = button.dataset.room;
      const price = button.dataset.price;

      const matchingOption = Array.from(roomSelect.options).find(option => {
        return option.dataset.room === roomName;
      });

      if (matchingOption) {
        roomSelect.value = price;
        updateRoom();
      }

      document.getElementById("rooms").scrollIntoView({
        behavior: "smooth",
        block: "start"
      });

      showToast(`${roomName} berhasil dipilih.`);
    });
  });

  // BOOKING
  document.getElementById("bookingBtn").addEventListener("click", () => {
    const selectedOption = roomSelect.options[roomSelect.selectedIndex];
    const roomName = selectedOption.dataset.room;
    const price = Number(roomSelect.value);

    const dateValue = moveInDate.value;
    let formattedDate = "Belum dipilih";

    if (dateValue) {
      const date = new Date(`${dateValue}T00:00:00`);
      formattedDate = date.toLocaleDateString("id-ID", {
        day: "numeric",
        month: "long",
        year: "numeric"
      });
    }

    document.getElementById("modalRoom").textContent = roomName;
    document.getElementById("modalPrice").textContent = formatRupiah(price);
    document.getElementById("modalDate").textContent = formattedDate;

    openModal(bookingModal);
  });

  document.getElementById("bookingModalClose").addEventListener("click", () => {
    closeModal(bookingModal);
  });

  bookingModal.addEventListener("click", event => {
    if (event.target === bookingModal) {
      closeModal(bookingModal);
    }
  });

  document.getElementById("confirmBookingBtn").addEventListener("click", () => {
    closeModal(bookingModal);

    showToast(
      "Simulasi booking berhasil! Fitur reservasi asli belum terhubung."
    );
  });

  // FAVORITE
  const favoriteBtn = document.getElementById("favoriteBtn");
  let isFavorite = false;

  favoriteBtn.addEventListener("click", () => {
    isFavorite = !isFavorite;

    if (isFavorite) {
      favoriteBtn.textContent = "♥ Tersimpan";
      favoriteBtn.style.color = "#e34c68";
      favoriteBtn.style.borderColor = "#f3c4ce";
      showToast("Properti ditambahkan ke favorit.");
    } else {
      favoriteBtn.textContent = "♡ Simpan";
      favoriteBtn.style.color = "";
      favoriteBtn.style.borderColor = "";
      showToast("Properti dihapus dari favorit.");
    }
  });

  // SHARE
  document.getElementById("shareBtn").addEventListener("click", async () => {
    const shareData = {
      title: "Parami Suites Co Living - mamikos",
      text: "Lihat properti kos ini di mamikos.",
      url: window.location.href
    };

    try {
      if (navigator.share) {
        await navigator.share(shareData);
      } else if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(shareData.url);
        showToast("Link properti berhasil disalin.");
      } else {
        showToast("Fitur bagikan tidak tersedia di browser ini.");
      }
    } catch (error) {
      if (error.name !== "AbortError") {
        showToast("Gagal membagikan link.");
      }
    }
  });

  // CONTACT
  function contactOwner() {
    showToast("Kontak pengelola belum dihubungkan pada versi demo.");
  }

  document.getElementById("contactOwnerBtn")
    .addEventListener("click", contactOwner);

  document.getElementById("sidebarContactBtn")
    .addEventListener("click", contactOwner);

  // HEADER DEMO BUTTONS
  document.getElementById("ownerLoginBtn").addEventListener("click", () => {
    showToast("Fitur login akan tersedia pada pengembangan berikutnya.");
  });

  document.getElementById("listPropertyBtn").addEventListener("click", () => {
    showToast("Fitur pasang iklan akan segera hadir di mamikos.");
  });

  // MOBILE NAVIGATION
  const mobileMenuBtn = document.getElementById("mobileMenuBtn");
  const mainNav = document.querySelector(".main-nav");

  mobileMenuBtn.addEventListener("click", () => {
    mainNav.classList.toggle("mobile-open");
  });

  mainNav.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("mobile-open");
    });
  });

  // KEYBOARD CONTROLS
  document.addEventListener("keydown", event => {
    if (lightbox.classList.contains("active")) {
      if (event.key === "ArrowRight") {
        showPhoto(currentPhoto + 1);
      }

      if (event.key === "ArrowLeft") {
        showPhoto(currentPhoto - 1);
      }

      if (event.key === "Escape") {
        closeModal(lightbox);
      }
    }

    if (event.key === "Escape" && bookingModal.classList.contains("active")) {
      closeModal(bookingModal);
    }
  });

  // SET MINIMUM MOVE-IN DATE
  const today = new Date();
  const localDate = new Date(
    today.getTime() - today.getTimezoneOffset() * 60000
  ).toISOString().split("T")[0];

  moveInDate.min = localDate;

  // INITIALIZE
  updateRoom();

  console.log("mamikos Property Detail Demo berhasil dimuat.");
});
