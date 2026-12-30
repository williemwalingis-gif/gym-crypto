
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

// SUBMIT PENGAJUAN SEWA
rentalForm?.addEventListener("submit", event => {
  event.preventDefault();

  if (!rentalForm.checkValidity()) {
    rentalForm.reportValidity();
    return;
  }

  showPaymentChoice();
});
// =====================================
// SISTEM PEMBAYARAN KOSIN
// =====================================

const RENTAL_PRICE = 1150000;
const DP_PERCENT = 40;

let selectedPaymentType = "";
let selectedPaymentMethod = "";

const paymentOverlay = document.createElement("div");

paymentOverlay.id = "kosinPaymentOverlay";

paymentOverlay.innerHTML = `
  <div class="kosin-payment-box">
    <button type="button" class="kosin-payment-close"
      id="closePaymentPopup">&times;</button>

    <div id="paymentPopupContent"></div>
  </div>
`;

document.body.appendChild(paymentOverlay);

// Style pop-up pembayaran
const paymentStyle = document.createElement("style");

paymentStyle.textContent = `
#kosinPaymentOverlay {
  display: none;
  position: fixed;
  inset: 0;
  z-index: 99999;
  background: rgba(20,30,25,.58);
  justify-content: center;
  align-items: center;
  padding: 18px;
  overflow-y: auto;
}

#kosinPaymentOverlay.active {
  display: flex;
}

.kosin-payment-box {
  position: relative;
  background: white;
  width: 100%;
  max-width: 480px;
  padding: 32px;
  border-radius: 18px;
  box-shadow: 0 15px 50px rgba(0,0,0,.2);
  color: #303b35;
}

.kosin-payment-close {
  position: absolute;
  right: 17px;
  top: 12px;
  border: 0;
  background: none;
  font-size: 30px;
  cursor: pointer;
  color: #777;
}

.kosin-payment-box h2 {
  font-size: 23px;
  margin: 8px 0;
}

.kosin-payment-subtitle {
  color: #858585;
  font-size: 14px;
  margin-bottom: 22px;
}

.kosin-payment-option {
  display: flex;
  align-items: center;
  justify-content: space-between;
  gap: 12px;
  border: 1px solid #ddd;
  padding: 17px;
  border-radius: 10px;
  margin: 12px 0;
  cursor: pointer;
}

.kosin-payment-option:has(input:checked) {
  border: 2px solid #159b55;
  background: #f1faf5;
}

.kosin-payment-option input {
  accent-color: #159b55;
  width: 18px;
  height: 18px;
}

.kosin-payment-option strong {
  color: #159b55;
}

.kosin-payment-total {
  background: #f1f8f3;
  padding: 18px;
  border-radius: 10px;
  margin: 20px 0;
}

.kosin-payment-total div {
  display: flex;
  justify-content: space-between;
  gap: 12px;
  margin: 10px 0;
}

.kosin-payment-button {
  width: 100%;
  padding: 15px;
  border: 0;
  border-radius: 9px;
  background: #159b55;
  color: white;
  font-weight: 700;
  font-size: 15px;
  cursor: pointer;
  margin-top: 12px;
}

.kosin-payment-button:hover {
  background: #108347;
}

.kosin-payment-back {
  width: 100%;
  background: white;
  border: 1px solid #ddd;
  padding: 13px;
  border-radius: 9px;
  margin-top: 9px;
  cursor: pointer;
}

@media(max-width:500px) {
  .kosin-payment-box {
    padding: 27px 20px;
  }
}
`;

document.head.appendChild(paymentStyle);

const paymentContent =
  document.getElementById("paymentPopupContent");

function openPaymentPopup() {
  paymentOverlay.classList.add("active");
  document.body.style.overflow = "hidden";
}

function closePaymentPopup() {
  paymentOverlay.classList.remove("active");

  if (!rentalApplication?.classList.contains("active")) {
    document.body.style.overflow = "";
  } else {
    document.body.style.overflow = "hidden";
  }
}

// Tahap 1: Pilih DP atau pembayaran penuh
function showPaymentChoice() {
  selectedPaymentType = "dp";

  paymentContent.innerHTML = `
    <h2>Pilih Metode Pembayaran Sewa</h2>

    <p class="kosin-payment-subtitle">
      Tentukan pembayaran pertama untuk pengajuan kos kamu.
    </p>

    <label class="kosin-payment-option">
      <span>
        <strong>DP 40%</strong><br>
        <small>Bayar uang muka terlebih dahulu</small>
      </span>
      <input type="radio" name="paymentType"
        value="dp" checked>
    </label>

    <label class="kosin-payment-option">
      <span>
        <strong>Pembayaran Penuh</strong><br>
        <small>Bayar seluruh biaya sewa di awal</small>
      </span>
      <input type="radio" name="paymentType"
        value="full">
    </label>

    <button type="button" class="kosin-payment-button"
      id="continuePaymentBtn">
      Lanjutkan
    </button>
  `;

  openPaymentPopup();

  paymentContent
    .querySelectorAll('input[name="paymentType"]')
    .forEach(radio => {
      radio.addEventListener("change", () => {
        selectedPaymentType = radio.value;
      });
    });

  document.getElementById("continuePaymentBtn")
    .addEventListener("click", () => {

      const selected = paymentContent.querySelector(
        'input[name="paymentType"]:checked'
      );

      if (!selected) {
        showToast("Silakan pilih metode pembayaran.");
        return;
      }

      selectedPaymentType = selected.value;
      showPaymentDetails();
    });
}

// Tahap 2: Rincian nominal dan metode pembayaran
function showPaymentDetails() {

  const dpAmount = Math.round(
    RENTAL_PRICE * DP_PERCENT / 100
  );

  const paymentAmount =
    selectedPaymentType === "dp"
      ? dpAmount
      : RENTAL_PRICE;

  const paymentLabel =
    selectedPaymentType === "dp"
      ? "DP 40%"
      : "Pembayaran penuh";

  paymentContent.innerHTML = `
    <h2>Rincian Pembayaran</h2>

    <p class="kosin-payment-subtitle">
      Periksa rincian pembayaran pertama kamu.
    </p>

    <div class="kosin-payment-total">
      <div>
        <span>Harga sewa</span>
        <strong>${formatRupiah(RENTAL_PRICE)}</strong>
      </div>

      <div>
        <span>Metode pembayaran</span>
        <strong>${paymentLabel}</strong>
      </div>

      <hr>

      <div>
        <strong>Total pembayaran pertama</strong>
        <strong style="color:#159b55">
          ${formatRupiah(paymentAmount)}
        </strong>
      </div>
    </div>

    <h3>Pilih metode pembayaran</h3>

    <label class="kosin-payment-option">
      <span><strong>DANA</strong></span>
      <input type="radio" name="paymentMethod" value="DANA">
    </label>

    <label class="kosin-payment-option">
      <span><strong>QRIS</strong></span>
      <input type="radio" name="paymentMethod" value="QRIS">
    </label>

    <label class="kosin-payment-option">
      <span><strong>ShopeePay</strong></span>
      <input type="radio" name="paymentMethod" value="ShopeePay">
    </label>

    <button class="kosin-payment-button"
      id="confirmPaymentBtn">
      Konfirmasi Pembayaran
    </button>

    <button class="kosin-payment-back"
      id="backPaymentBtn">
      Kembali
    </button>
  `;

  document.getElementById("confirmPaymentBtn")
    .addEventListener("click", () => {

      const selected = document.querySelector(
        'input[name="paymentMethod"]:checked'
      );

      if (!selected) {
        alert("Silakan pilih metode pembayaran.");
        return;
      }

      selectedPaymentMethod = selected.value;

      showPaymentSuccess(paymentAmount, paymentLabel);
    });

  document.getElementById("backPaymentBtn")
    .addEventListener("click", showPaymentChoice);
}

// Tahap 3: Konfirmasi simulasi
function showPaymentSuccess(amount, paymentLabel) {

  paymentContent.innerHTML = `
    <div style="text-align:center;padding:15px 0">
      <div style="font-size:48px;color:#159b55">✓</div>

      <h2>Simulasi Pembayaran Berhasil</h2>

      <p class="kosin-payment-subtitle">
        Pengajuan sewa kamu berhasil disimulasikan.
      </p>

      <div class="kosin-payment-total">
        <div>
          <span>Jenis pembayaran</span>
          <strong>${paymentLabel}</strong>
        </div>

        <div>
          <span>Metode</span>
          <strong>${selectedPaymentMethod}</strong>
        </div>

        <hr>

        <div>
          <strong>Total</strong>
          <strong style="color:#159b55">
            ${formatRupiah(amount)}
          </strong>
        </div>
      </div>

      <p style="font-size:12px;color:#888">
        Ini hanya simulasi KOSIN. Tidak ada uang yang ditransfer.
      </p>

      <button class="kosin-payment-button"
        id="finishPaymentBtn">
        Selesai
      </button>
    </div>
  `;

  document.getElementById("finishPaymentBtn")
    .addEventListener("click", () => {

      closePaymentPopup();
      closeRentalApplication();

      rentalForm.reset();

      if (noteCount) noteCount.textContent = "0";
      if (ktpUploadText) {
        ktpUploadText.textContent = "Upload foto KTP";
      }

      showToast("Simulasi pengajuan sewa selesai!");
    });
}

document.getElementById("closePaymentPopup")
  .addEventListener("click", closePaymentPopup);

paymentOverlay.addEventListener("click", event => {
  if (event.target === paymentOverlay) {
    closePaymentPopup();
  }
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
