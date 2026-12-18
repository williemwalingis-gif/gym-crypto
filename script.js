
/* =========================================
   KOSIN - MARKETPLACE KOS
   Demo JavaScript
========================================= */


/* =========================================
   DATA KOS DEMO
========================================= */

const kosData = [
    {
        id: 1,
        name: "Kost Harmoni Cianjur",
        location: "Cianjur, Jawa Barat",
        address: "Jl. Dr. Muwardi, Cianjur",
        price: 750000,
        gender: "putra",
        type: "Kos Putra",
        facilities: [
            "AC",
            "WiFi",
            "Parkir",
            "Kamar Mandi Dalam"
        ],
        description:
            "Kos nyaman dengan lingkungan tenang dan lokasi strategis. Cocok untuk mahasiswa maupun pekerja.",
        rules: [
            "Jam malam pukul 23.00",
            "Dilarang membawa hewan",
            "Menjaga kebersihan kamar"
        ],
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900",
            "https://images.unsplash.com/photo-1616486232086-81d7c6a9e3f4?w=900"
        ]
    },

    {
        id: 2,
        name: "Kost Exclusive Sukabumi",
        location: "Sukabumi, Jawa Barat",
        address: "Jl. Siliwangi, Sukabumi",
        price: 1200000,
        gender: "putri",
        type: "Kos Putri",
        facilities: [
            "AC",
            "WiFi",
            "Parkir",
            "Kamar Mandi Dalam"
        ],
        description:
            "Hunian kos dengan desain modern, fasilitas lengkap, dan suasana nyaman.",
        rules: [
            "Khusus penghuni perempuan",
            "Tidak diperbolehkan merokok",
            "Menjaga ketertiban lingkungan"
        ],
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900",
            "https://images.unsplash.com/photo-1616486232086-81d7c6a9e3f4?w=900"
        ]
    },

    {
        id: 3,
        name: "Kost Minimalis Bandung",
        location: "Bandung, Jawa Barat",
        address: "Jl. Dipatiukur, Bandung",
        price: 950000,
        gender: "campur",
        type: "Kos Campur",
        facilities: [
            "WiFi",
            "Parkir",
            "Kamar Mandi Dalam"
        ],
        description:
            "Kos minimalis dengan akses mudah ke kampus, pusat kuliner, dan transportasi umum.",
        rules: [
            "Tamu wajib melapor",
            "Tidak berisik setelah pukul 22.00",
            "Menjaga fasilitas bersama"
        ],
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900",
            "https://images.unsplash.com/photo-1616486232086-81d7c6a9e3f4?w=900"
        ]
    },

    {
        id: 4,
        name: "Kost Putri Garden Residence",
        location: "Cianjur, Jawa Barat",
        address: "Jl. Abdullah Bin Nuh, Cianjur",
        price: 850000,
        gender: "putri",
        type: "Kos Putri",
        facilities: [
            "AC",
            "WiFi",
            "Kamar Mandi Dalam"
        ],
        description:
            "Kos putri dengan suasana asri, kamar bersih, dan fasilitas untuk menunjang aktivitas sehari-hari.",
        rules: [
            "Khusus perempuan",
            "Tidak boleh membawa tamu menginap",
            "Menjaga kebersihan"
        ],
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900",
            "https://images.unsplash.com/photo-1616486232086-81d7c6a9e3f4?w=900"
        ]
    },

    {
        id: 5,
        name: "Kost Premium Asia Afrika",
        location: "Bandung, Jawa Barat",
        address: "Jl. Asia Afrika, Bandung",
        price: 1750000,
        gender: "campur",
        type: "Kos Campur",
        facilities: [
            "AC",
            "WiFi",
            "Parkir",
            "Kamar Mandi Dalam"
        ],
        description:
            "Kos premium dengan interior modern dan lokasi dekat pusat bisnis dan perbelanjaan.",
        rules: [
            "Tamu wajib melapor",
            "Dilarang merusak fasilitas",
            "Menjaga ketertiban"
        ],
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900",
            "https://images.unsplash.com/photo-1616486232086-81d7c6a9e3f4?w=900"
        ]
    },

    {
        id: 6,
        name: "Kost Nyaman Cikole",
        location: "Sukabumi, Jawa Barat",
        address: "Jl. Cikole, Sukabumi",
        price: 650000,
        gender: "putra",
        type: "Kos Putra",
        facilities: [
            "WiFi",
            "Parkir"
        ],
        description:
            "Kos ekonomis dengan akses mudah ke berbagai fasilitas umum dan pusat aktivitas kota.",
        rules: [
            "Jam malam pukul 23.00",
            "Menjaga kebersihan kamar",
            "Tamu wajib melapor"
        ],
        images: [
            "https://images.unsplash.com/photo-1616486338812-3dadae4b4ace?w=900",
            "https://images.unsplash.com/photo-1615874959474-d609969a20ed?w=900",
            "https://images.unsplash.com/photo-1618221195710-dd6b41faaea6?w=900",
            "https://images.unsplash.com/photo-1616486029423-aaa4789e8c9a?w=900",
            "https://images.unsplash.com/photo-1617104678098-de229db51175?w=900",
            "https://images.unsplash.com/photo-1616486232086-81d7c6a9e3f4?w=900"
        ]
    }
];


/* =========================================
   ELEMENTS
========================================= */

const kosContainer = document.getElementById("kosContainer");
const listingCount = document.getElementById("listingCount");
const emptyState = document.getElementById("emptyState");

const searchLocation = document.getElementById("searchLocation");
const filterGender = document.getElementById("filterGender");
const filterPrice = document.getElementById("filterPrice");
const sortPrice = document.getElementById("sortPrice");

const searchBtn = document.getElementById("searchBtn");

const kosModal = document.getElementById("kosModal");
const kosDetail = document.getElementById("kosDetail");
const closeModal = document.getElementById("closeModal");


/* =========================================
   STORAGE FAVORIT
========================================= */

let favorites = [];

try {
    const savedFavorites = JSON.parse(
        localStorage.getItem("kosinFavorites") || "[]"
    );

    favorites = Array.isArray(savedFavorites)
        ? savedFavorites
        : [];

} catch (error) {
    favorites = [];
}

function saveFavorites() {
    localStorage.setItem(
        "kosinFavorites",
        JSON.stringify(favorites)
    );
}


/* =========================================
   FORMAT RUPIAH
========================================= */

function formatRupiah(number) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(number);
}


/* =========================================
   RENDER LISTING
========================================= */

function renderKos(data) {

    kosContainer.innerHTML = "";

    listingCount.textContent =
        `Menampilkan ${data.length} pilihan kos`;

    if (data.length === 0) {
        emptyState.hidden = false;
        return;
    }

    emptyState.hidden = true;

    data.forEach(kos => {

        const isFavorite = favorites.includes(kos.id);

        const card = document.createElement("article");

        card.className = "kos-card";

        card.innerHTML = `
            <div class="kos-image">

                <img
                    src="${kos.images[0]}"
                    alt="${kos.name}"
                    loading="lazy"
                >

                <span class="kos-type">
                    ${kos.type}
                </span>

                <button
                    class="kos-favorite ${isFavorite ? "active" : ""}"
                    data-favorite="${kos.id}"
                    aria-label="Simpan favorit"
                    type="button"
                >
                    ${isFavorite ? "♥" : "♡"}
                </button>

            </div>

            <div class="kos-card-body">

                <div class="kos-location">
                    📍 ${kos.location}
                </div>

                <h3 class="kos-title">
                    ${kos.name}
                </h3>

                <div class="kos-facilities">
                    ${kos.facilities.slice(0, 4).map(item =>
                        `<span>${item}</span>`
                    ).join("")}
                </div>

                <div class="kos-card-footer">

                    <div class="kos-price">
                        ${formatRupiah(kos.price)}
                        <small>per bulan</small>
                    </div>

                    <button
                        class="detail-btn"
                        data-detail="${kos.id}"
                        type="button"
                    >
                        Lihat Detail
                    </button>

                </div>

            </div>
        `;

        kosContainer.appendChild(card);

    });

}


/* =========================================
   SEARCH + FILTER
========================================= */

let activeFacilities = [];

function filterKos() {

    const keyword = searchLocation.value
        .trim()
        .toLowerCase();

    const gender = filterGender.value;

    const maxPrice = filterPrice.value
        ? Number(filterPrice.value)
        : Infinity;

    let results = kosData.filter(kos => {

        const searchableText = (
            kos.name + " " +
            kos.location + " " +
            kos.address
        ).toLowerCase();

        const matchKeyword =
            searchableText.includes(keyword);

        const matchGender =
            !gender || kos.gender === gender;

        const matchPrice =
            kos.price <= maxPrice;

        const matchFacilities =
            activeFacilities.every(facility =>
                kos.facilities.includes(facility)
            );

        return (
            matchKeyword &&
            matchGender &&
            matchPrice &&
            matchFacilities
        );

    });

    if (sortPrice.value === "low") {
        results.sort((a, b) => a.price - b.price);
    }

    if (sortPrice.value === "high") {
        results.sort((a, b) => b.price - a.price);
    }

    renderKos(results);
}


/* =========================================
   SEARCH EVENTS
========================================= */

searchBtn.addEventListener("click", () => {
    filterKos();

    document.getElementById("listing")
        .scrollIntoView({
            behavior: "smooth"
        });
});

searchLocation.addEventListener("keydown", event => {

    if (event.key === "Enter") {
        filterKos();
    }

});

filterGender.addEventListener("change", filterKos);
filterPrice.addEventListener("change", filterKos);
sortPrice.addEventListener("change", filterKos);


/* =========================================
   QUICK FACILITY FILTER
========================================= */

document.querySelectorAll(".chip").forEach(chip => {

    chip.addEventListener("click", () => {

        const facility = chip.dataset.facility;

        chip.classList.toggle("active");

        if (activeFacilities.includes(facility)) {

            activeFacilities =
                activeFacilities.filter(
                    item => item !== facility
                );

        } else {

            activeFacilities.push(facility);

        }

        filterKos();

    });

});


/* =========================================
   FAVORITE BUTTON
========================================= */

kosContainer.addEventListener("click", event => {

    const button = event.target.closest("[data-favorite]");

    if (!button) return;

    event.stopPropagation();

    const id = Number(button.dataset.favorite);

    if (favorites.includes(id)) {

        favorites = favorites.filter(
            item => item !== id
        );

    } else {

        favorites.push(id);

    }

    saveFavorites();
    filterKos();

});


/* =========================================
   DETAIL KOS
========================================= */

function openKosDetail(id) {

    const kos = kosData.find(item => item.id === id);

    if (!kos) return;

    kosDetail.innerHTML = `

        <div class="detail-gallery">

            ${kos.images.map((image, index) => `
                <img
                    src="${image}"
                    alt="Foto ${index + 1} ${kos.name}"
                    loading="${index === 0 ? "eager" : "lazy"}"
                >
            `).join("")}

        </div>

        <span class="section-label">
            ${kos.type}
        </span>

        <h2 class="detail-title">
            ${kos.name}
        </h2>

        <div class="detail-location">
            📍 ${kos.address}
        </div>

        <div class="detail-price">
            ${formatRupiah(kos.price)}
            <small>/ bulan</small>
        </div>

        <div class="detail-section">

            <h3>Deskripsi Kos</h3>

            <p>${kos.description}</p>

        </div>

        <div class="detail-section">

            <h3>Fasilitas</h3>

            <div class="detail-facilities">

                ${kos.facilities.map(item => `
                    <span>✓ ${item}</span>
                `).join("")}

            </div>

        </div>

        <div class="detail-section">

            <h3>Peraturan Kos</h3>

            <div class="detail-facilities">

                ${kos.rules.map(item => `
                    <span>• ${item}</span>
                `).join("")}

            </div>

        </div>

        <button
            class="contact-btn"
            id="contactOwnerBtn"
            type="button"
        >
            Hubungi Pemilik Kos
        </button>

        <p style="
            color:#9aa5b5;
            font-size:10px;
            margin-top:10px;
            text-align:center;
        ">
            Ini adalah simulasi demo. Belum terhubung dengan pemilik kos.
        </p>

    `;

    kosModal.classList.add("show");

    document.body.style.overflow = "hidden";

}


/* =========================================
   DETAIL CLICK EVENT
========================================= */

kosContainer.addEventListener("click", event => {

    const button = event.target.closest("[data-detail]");

    if (!button) return;

    const id = Number(button.dataset.detail);

    openKosDetail(id);

});


/* =========================================
   CLOSE MODAL
========================================= */

function closeKosModal() {

    kosModal.classList.remove("show");

    document.body.style.overflow = "";

}

closeModal.addEventListener("click", closeKosModal);

kosModal.addEventListener("click", event => {

    if (event.target === kosModal) {
        closeKosModal();
    }

});

document.addEventListener("keydown", event => {

    if (event.key === "Escape") {
        closeKosModal();
    }

});


/* =========================================
   CONTACT SIMULATION
========================================= */

kosDetail.addEventListener("click", event => {

    if (event.target.id === "contactOwnerBtn") {

        alert(
            "Fitur kontak pemilik kos belum tersedia. Ini masih versi demo KOSIN."
        );

    }

});


/* =========================================
   OWNER LISTING SIMULATION
========================================= */

function showOwnerDemo() {

    alert(
        "Fitur pasang iklan kos akan tersedia pada pengembangan berikutnya."
    );

}

document.getElementById("ownerBtn")
    .addEventListener("click", showOwnerDemo);

document.getElementById("ownerBannerBtn")
    .addEventListener("click", showOwnerDemo);


/* =========================================
   LOGIN SIMULATION
========================================= */

document.getElementById("loginBtn")
    .addEventListener("click", () => {

        alert(
            "Fitur login belum tersedia pada versi demo."
        );

    });


/* =========================================
   INITIALIZE
========================================= */

renderKos(kosData);

console.log("KOSIN Marketplace Demo berhasil dimuat.");
