
document.addEventListener("DOMContentLoaded", () => {

  // =====================================
  // ELEMENTS
  // =====================================

  const toast = document.getElementById("toast");
  const durationSelect = document.getElementById("durationSelect");
  const bookingPrice = document.querySelector(".booking-price");

  const summaryPrice = document.getElementById("summaryPrice");
  const moveInDate = document.getElementById("moveInDate");

  const bookingModal = document.getElementById("bookingModal");
  const lightbox = document.getElementById("lightbox");
  const lightboxImage = document.getElementById("lightboxImage");
  const photoCounter = document.getElementById("photoCounter");

  // CHAT ELEMENTS
  const ownerChat = document.getElementById("ownerChat");
  const chatOverlay = document.getElementById("chatOverlay");
  const closeOwnerChat = document.getElementById("closeOwnerChat");

  const PRICE = 1150000;
  const OWNER_NAME = "Abdi Home";

  let currentPhoto = 0;
  let toastTimer;
  let isFavorite = false;

  // =====================================
  // HELPER
  // =====================================

  function formatRupiah(value) {
    return new Intl.NumberFormat("id-ID", {
      style: "currency",
      currency: "IDR",
      maximumFractionDigits: 0
    }).format(Number(value));
  }

  function showToast(message) {
    if (!toast) return;

    toast.textContent = message;
    toast.classList.add("show");

    clearTimeout(toastTimer);

    toastTimer = setTimeout(() => {
      toast.classList.remove("show");
    }, 2600);
  }

  function updateBodyScroll() {
    const chatActive = ownerChat?.classList.contains("active");
    const bookingActive = bookingModal?.classList.contains("active");
    const lightboxActive = lightbox?.classList.contains("active");

    document.body.style.overflow =
      chatActive || bookingActive || lightboxActive
        ? "hidden"
        : "";
  }

  function openModal(modal) {
    if (!modal) return;

    modal.classList.add("active");
    modal.setAttribute("aria-hidden", "false");

    updateBodyScroll();
  }

  function closeModal(modal) {
    if (!modal) return;

    modal.classList.remove("active");
    modal.setAttribute("aria-hidden", "true");

    updateBodyScroll();
  }

  // =====================================
  // PHOTO GALLERY - 12 PHOTOS
  // =====================================

  const photoButtons = Array.from(
    document.querySelectorAll(".photo-button")
  );

  const photos = photoButtons
    .map(button => {
      const image = button.querySelector("img");

      if (!image) return null;

      return {
        src: image.src,
        alt: image.alt
      };
    })
    .filter(Boolean);

  function showPhoto(index) {
    if (!photos.length || !lightboxImage) return;

    currentPhoto = (index + photos.length) % photos.length;

    lightboxImage.src = photos[currentPhoto].src;
    lightboxImage.alt = photos[currentPhoto].alt;

    if (photoCounter) {
      photoCounter.textContent =
        `${currentPhoto + 1} / ${photos.length}`;
    }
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

  document.getElementById("lightboxClose")
    ?.addEventListener("click", () => {
      closeModal(lightbox);
    });

  document.getElementById("prevPhoto")
    ?.addEventListener("click", () => {
      showPhoto(currentPhoto - 1);
    });

  document.getElementById("nextPhoto")
    ?.addEventListener("click", () => {
      showPhoto(currentPhoto + 1);
    });

  lightbox?.addEventListener("click", event => {
    if (event.target === lightbox) {
      closeModal(lightbox);
    }
  });

  // =====================================
  // FIXED PROPERTY PRICE
  // =====================================

  if (bookingPrice) {
    bookingPrice.innerHTML =
      `${formatRupiah(PRICE)}<span>/bulan</span>`;
  }

  if (summaryPrice) {
    summaryPrice.textContent = formatRupiah(PRICE);
  }

  // =====================================
  // DURATION SELECTION
  // =====================================

  durationSelect?.addEventListener("change", () => {
    const duration = Number(durationSelect.value);

    const durationText = duration === 1
      ? "1 bulan"
      : `${duration} bulan`;

    showToast(`Durasi sewa ${durationText} dipilih.`);
  });

  // =====================================
  // BOOKING
  // =====================================

  document.getElementById("bookingBtn")
    ?.addEventListener("click", () => {

      const duration = Number(durationSelect?.value || 1);
      const dateValue = moveInDate?.value;

      let formattedDate = "Belum dipilih";

      if (dateValue) {
        const date = new Date(`${dateValue}T00:00:00`);

        formattedDate = date.toLocaleDateString("id-ID", {
          day: "numeric",
          month: "long",
          year: "numeric"
        });
      }

      const modalRoom = document.getElementById("modalRoom");
      const modalPrice = document.getElementById("modalPrice");
      const modalDate = document.getElementById("modalDate");

      if (modalRoom) {
        modalRoom.textContent = "Kamar Kos";
      }

      if (modalPrice) {
        modalPrice.textContent =
          `${formatRupiah(PRICE)} / bulan`;
      }

      if (modalDate) {
        modalDate.textContent =
          `${formattedDate} (${duration} bulan)`;
      }

      openModal(bookingModal);
    });

  document.getElementById("bookingModalClose")
    ?.addEventListener("click", () => {
      closeModal(bookingModal);
    });

  bookingModal?.addEventListener("click", event => {
    if (event.target === bookingModal) {
      closeModal(bookingModal);
    }
  });

  
// =====================================
// HALAMAN PENGAJUAN SEWA
// =====================================

const rentalApplication =
  document.getElementById("rentalApplication");

const rentalForm =
  document.getElementById("rentalApplicationForm");
  // TOMBOL KONFIRMASI SIMULASI
const confirmBookingBtn =
  document.getElementById("confirmBookingBtn");

confirmBookingBtn?.addEventListener("click", () => {

  // Tutup pop-up konfirmasi
  closeModal(bookingModal);

  // Buka halaman pengajuan sewa
  if (rentalApplication) {
    rentalApplication.classList.add("active");
    rentalApplication.setAttribute("aria-hidden", "false");

    document.body.style.overflow = "hidden";

    // Mulai dari bagian paling atas halaman
    rentalApplication.scrollTop = 0;
  } else {
    showToast("Halaman pengajuan sewa tidak ditemukan.");
  }

});

// Tutup halaman pengajuan
function closeRentalApplication() {
  rentalApplication.classList.remove("active");
  rentalApplication.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

// Tombol X
document.getElementById("closeApplication")
  .addEventListener("click", closeRentalApplication);

// Kembali ke halaman properti
document.getElementById("backToProperty")
  .addEventListener("click", () => {
    closeRentalApplication();
  });

// Hitung karakter catatan
const tenantNote = document.getElementById("tenantNote");
const noteCount = document.getElementById("noteCount");

tenantNote.addEventListener("input", () => {
  noteCount.textContent = tenantNote.value.length;
});

// Upload KTP opsional
const tenantKtp = document.getElementById("tenantKtp");
const ktpUploadText = document.getElementById("ktpUploadText");

tenantKtp.addEventListener("change", () => {
  if (tenantKtp.files.length > 0) {
    ktpUploadText.textContent = tenantKtp.files[0].name;
  } else {
    ktpUploadText.textContent = "Upload foto KTP";
  }
});

// =====================================
// SISTEM PEMBAYARAN KOSIN
// =====================================

const paymentOverlay = document.getElementById("paymentOverlay");
const paymentResultOverlay = document.getElementById("paymentResultOverlay");

const DP_AMOUNT = 400000;
const FULL_AMOUNT = PRICE;

const paymentPlanInputs = document.querySelectorAll(
  'input[name="paymentPlan"]'
);

const paymentMethodInputs = document.querySelectorAll(
  'input[name="paymentMethod"]'
);

// Format nominal pembayaran
function updatePaymentSummary() {
  const selectedPlan = document.querySelector(
    'input[name="paymentPlan"]:checked'
  );

  if (!selectedPlan) return;

  const isDP = selectedPlan.value === "dp";
  const amount = isDP ? DP_AMOUNT : FULL_AMOUNT;
  const remaining = PRICE - amount;

  document.getElementById("paymentBasePrice").textContent =
    formatRupiah(PRICE);

  document.getElementById("dpAmount").textContent =
    formatRupiah(DP_AMOUNT);

  document.getElementById("fullAmount").textContent =
    formatRupiah(FULL_AMOUNT);

  document.getElementById("selectedPlanText").textContent =
    isDP ? "DP Rp400.000" : "Pembayaran penuh";

  document.getElementById("selectedPaymentAmount").textContent =
    formatRupiah(amount);

  document.getElementById("remainingPaymentRow").style.display =
    isDP ? "flex" : "none";

  document.getElementById("remainingPayment").textContent =
    formatRupiah(remaining);
}

paymentPlanInputs.forEach(input => {
  input.addEventListener("change", updatePaymentSummary);
});

// Submit pengajuan sewa
rentalForm.addEventListener("submit", event => {
  event.preventDefault();

  if (!rentalForm.reportValidity()) return;

  if (!paymentOverlay) {
    showToast("Popup pembayaran tidak ditemukan.");
    return;
  }

  updatePaymentSummary();

  closeRentalApplication();

  paymentOverlay.classList.add("active");
  paymentOverlay.setAttribute("aria-hidden", "false");
  document.body.style.overflow = "hidden";
});

// Tutup popup pembayaran
document.getElementById("closePaymentModal")
  ?.addEventListener("click", () => {
    paymentOverlay.classList.remove("active");
    paymentOverlay.setAttribute("aria-hidden", "true");
    document.body.style.overflow = "";
  });

// Lanjutkan simulasi pembayaran
document.getElementById("continuePaymentBtn")
  ?.addEventListener("click", () => {

    const selectedPlan = document.querySelector(
      'input[name="paymentPlan"]:checked'
    );

    const selectedMethod = document.querySelector(
      'input[name="paymentMethod"]:checked'
    );

    if (!selectedPlan || !selectedMethod) {
      showToast("Pilih jenis dan metode pembayaran.");
      return;
    }

    const isDP = selectedPlan.value === "dp";
    const amount = isDP ? DP_AMOUNT : FULL_AMOUNT;

    document.getElementById("resultMethod").textContent =
      selectedMethod.value;

    document.getElementById("resultPlan").textContent =
      isDP ? "DP Rp400.000" : "Pembayaran penuh";

    document.getElementById("resultAmount").textContent =
      formatRupiah(amount);

    paymentOverlay.classList.remove("active");
    paymentOverlay.setAttribute("aria-hidden", "true");

    paymentResultOverlay.classList.add("active");
    paymentResultOverlay.setAttribute("aria-hidden", "false");
  });

// Tutup popup hasil pembayaran
function closePaymentResult() {
  paymentResultOverlay.classList.remove("active");
  paymentResultOverlay.setAttribute("aria-hidden", "true");
  document.body.style.overflow = "";
}

document.getElementById("closePaymentResult")
  ?.addEventListener("click", closePaymentResult);

// Selesaikan simulasi
document.getElementById("finishPaymentBtn")
  ?.addEventListener("click", () => {

    closePaymentResult();

    rentalForm.reset();

    if (noteCount) noteCount.textContent = "0";
    if (ktpUploadText) {
      ktpUploadText.textContent = "Upload foto KTP";
    }

    showToast(
      "Simulasi pembayaran berhasil! Tidak ada transaksi sungguhan."
    );
  });


  // =====================================
  // FAVORITE
  // =====================================

  const favoriteBtn = document.getElementById("favoriteBtn");

  favoriteBtn?.addEventListener("click", () => {
    isFavorite = !isFavorite;

    if (isFavorite) {
      favoriteBtn.textContent = "♥ Tersimpan";
      favoriteBtn.style.color = "#e34c68";
      favoriteBtn.style.borderColor = "#f3c4ce";

      showToast("Properti berhasil ditambahkan ke favorit.");
    } else {
      favoriteBtn.textContent = "♡ Simpan";
      favoriteBtn.style.color = "";
      favoriteBtn.style.borderColor = "";

      showToast("Properti dihapus dari favorit.");
    }
  });

  // =====================================
  // SHARE
  // =====================================

  document.getElementById("shareBtn")
    ?.addEventListener("click", async () => {

      const shareData = {
        title: "Kost Trinity Tanjung Duren - KOSIN",
        text: "Lihat properti kos ini di KOSIN.",
        url: window.location.href
      };

      try {
        if (navigator.share) {
          await navigator.share(shareData);
        } else if (
          navigator.clipboard &&
          window.isSecureContext
        ) {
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

  // =====================================
  // OWNER CHAT - ABDI HOME
  // =====================================

  function openOwnerChat() {
    if (!ownerChat || !chatOverlay) return;

    ownerChat.classList.add("active");
    chatOverlay.classList.add("active");

    updateBodyScroll();
  }

  function closeOwnerChatPanel() {
    if (!ownerChat || !chatOverlay) return;

    ownerChat.classList.remove("active");
    chatOverlay.classList.remove("active");

    updateBodyScroll();
  }

  document.getElementById("contactOwnerBtn")
    ?.addEventListener("click", openOwnerChat);

  document.getElementById("sidebarContactBtn")
    ?.addEventListener("click", openOwnerChat);

  closeOwnerChat?.addEventListener(
    "click",
    closeOwnerChatPanel
  );

  chatOverlay?.addEventListener(
    "click",
    closeOwnerChatPanel
  );

  // =====================================
  // SEARCH
  // =====================================

  document.getElementById("searchForm")
    ?.addEventListener("submit", event => {

      event.preventDefault();

      const keyword =
        document.getElementById("searchInput")?.value.trim();

      if (!keyword) {
        showToast("Masukkan lokasi atau nama kos terlebih dahulu.");
        return;
      }

      showToast(`Pencarian "${keyword}" akan segera tersedia.`);
    });

  // =====================================
  // MOBILE NAVIGATION
  // =====================================

  const mobileMenuBtn =
    document.getElementById("mobileMenuBtn");

  const mainNav = document.querySelector(".main-nav");

  mobileMenuBtn?.addEventListener("click", () => {
    mainNav?.classList.toggle("mobile-open");
  });

  mainNav?.querySelectorAll("a").forEach(link => {
    link.addEventListener("click", () => {
      mainNav.classList.remove("mobile-open");
    });
  });

  // =====================================
  // DETAIL NAVIGATION
  // =====================================

  const detailLinks =
    document.querySelectorAll(".detail-nav-link");

  detailLinks.forEach(link => {
    link.addEventListener("click", () => {
      detailLinks.forEach(item => {
        item.classList.remove("active");
      });

      link.classList.add("active");
    });
  });

  // =====================================
  // DESCRIPTION TOGGLE
  // =====================================

  const descriptionText =
    document.getElementById("descriptionText");

  const descriptionToggle =
    document.getElementById("descriptionToggle");

  descriptionToggle?.addEventListener("click", () => {
    descriptionText?.classList.toggle("expanded");

    const expanded =
      descriptionText?.classList.contains("expanded");

    descriptionToggle.textContent = expanded
      ? "Lihat lebih sedikit"
      : "Lihat lebih banyak";
  });

  // =====================================
  // KEYBOARD CONTROLS
  // =====================================

  document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
      closeOwnerChatPanel();

      if (lightbox?.classList.contains("active")) {
        closeModal(lightbox);
      }

      if (bookingModal?.classList.contains("active")) {
        closeModal(bookingModal);
      }
    }

    if (lightbox?.classList.contains("active")) {
      if (event.key === "ArrowRight") {
        showPhoto(currentPhoto + 1);
      }

      if (event.key === "ArrowLeft") {
        showPhoto(currentPhoto - 1);
      }
    }
  });

  // =====================================
  // MINIMUM MOVE-IN DATE
  // =====================================

  if (moveInDate) {
    const today = new Date();

    const localDate = new Date(
      today.getTime() - today.getTimezoneOffset() * 60000
    ).toISOString().split("T")[0];

    moveInDate.min = localDate;
  }

  // =====================================
  // INITIALIZE
  // =====================================

  console.log("KOSIN Property Detail berhasil dimuat.");
  console.log(`Jumlah foto galeri: ${photos.length}`);
  console.log(`Harga properti: ${formatRupiah(PRICE)}`);
  console.log(`Pemilik properti: ${OWNER_NAME}`);

});
