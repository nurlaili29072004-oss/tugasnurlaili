const produk = [
    {
        nama: "Air Red Sneakers",
        kategori: "Sneakers",
        harga: 350000,
        gambar: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Classic White",
        kategori: "Casual",
        harga: 280000,
        gambar: "https://images.unsplash.com/photo-1549298916-b41d501d3772?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Urban Sport",
        kategori: "Sport",
        harga: 425000,
        gambar: "https://images.unsplash.com/photo-1460353581641-37baddab0fa2?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Street Black",
        kategori: "Sneakers",
        harga: 320000,
        gambar: "https://images.unsplash.com/photo-1552346154-21d32810aba3?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Daily Runner",
        kategori: "Sport",
        harga: 390000,
        gambar: "https://images.unsplash.com/photo-1539185441755-769473a23570?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Creamy Casual",
        kategori: "Casual",
        harga: 260000,
        gambar: "https://images.unsplash.com/photo-1495555961986-6d4c1ecb7be3?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Retro Sneakers",
        kategori: "Sneakers",
        harga: 375000,
        gambar: "https://images.unsplash.com/photo-1525966222134-fcfa99b8ae77?auto=format&fit=crop&w=600&q=80"
    },
    {
        nama: "Active Runner",
        kategori: "Sport",
        harga: 450000,
        gambar: "https://images.unsplash.com/photo-1552674605-db6ffd4facb5?auto=format&fit=crop&w=600&q=80"
    }
];

let keranjang = [];
let kategoriAktif = "Semua";

const grid = document.getElementById("product-grid");
const search = document.getElementById("search");
const jumlahCart = document.getElementById("jumlah-cart");

// Format harga menjadi Rupiah
function formatRupiah(angka) {
    return new Intl.NumberFormat("id-ID", {
        style: "currency",
        currency: "IDR",
        maximumFractionDigits: 0
    }).format(angka);
}

// Menampilkan daftar produk
function tampilkanProduk() {
    const kataKunci = search.value.toLowerCase().trim();

    const hasil = produk
        .map((item, index) => ({ ...item, index }))
        .filter(item => {
            const cocokKategori =
                kategoriAktif === "Semua" ||
                item.kategori === kategoriAktif;

            const cocokNama =
                item.nama.toLowerCase().includes(kataKunci);

            return cocokKategori && cocokNama;
        });

    if (hasil.length === 0) {
        grid.innerHTML = `
            <p class="empty">
                Sepatu tidak ditemukan. Coba kata kunci lain.
            </p>`;
        return;
    }

    grid.innerHTML = hasil.map(item => `
        <article class="product-card">
            <img
                class="product-image"
                src="${item.gambar}"
                alt="${item.nama}"
                loading="lazy"
            >

            <div class="product-info">
                <span class="category">${item.kategori}</span>
                <h3>${item.nama}</h3>
                <p>${formatRupiah(item.harga)}</p>

                <button
                    class="add-btn"
                    onclick="tambahKeranjang(${item.index})">
                    + Tambah ke Keranjang
                </button>
            </div>
        </article>
    `).join("");
}

// Menambahkan sepatu ke keranjang
function tambahKeranjang(index) {
    if (index < 0 || index >= produk.length) {
        return;
    }

    keranjang.push(produk[index]);
    jumlahCart.textContent = keranjang.length;

    alert(
        produk[index].nama +
        " berhasil ditambahkan ke keranjang!"
    );
}

// Melihat isi keranjang
function lihatKeranjang() {
    if (keranjang.length === 0) {
        alert("Keranjang kamu masih kosong.");
        return;
    }

    const daftar = keranjang.map((item, index) =>
        `${index + 1}. ${item.nama} - ${formatRupiah(item.harga)}`
    ).join("\n");

    const total = keranjang.reduce(
        (jumlah, item) => jumlah + item.harga,
        0
    );

    alert(
        "KERANJANG BELANJA\n\n" +
        daftar +
        "\n\nTotal: " + formatRupiah(total)
    );
}

// Filter kategori produk
document.querySelectorAll(".filter").forEach(tombol => {
    tombol.addEventListener("click", () => {
        document.querySelectorAll(".filter").forEach(btn => {
            btn.classList.remove("active");
        });

        tombol.classList.add("active");
        kategoriAktif = tombol.dataset.kategori;

        tampilkanProduk();
    });
});

// Pencarian sepatu
search.addEventListener("input", tampilkanProduk);

// Tampilkan produk ketika halaman dibuka
tampilkanProduk();