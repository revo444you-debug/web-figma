// Data produk lengkap
const products = {
    nova14pro: {
        name: "HUAWEI nova 14 Pro",
        subtitle: "Pro Your Portrait",
        price: "Rp 8.999.000",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop&q=80",
        description: "HUAWEI nova 14 Pro menghadirkan pengalaman fotografi portrait yang profesional dengan teknologi kamera terdepan.",
        specs: [
            "Layar OLED 6.78 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera telephoto portrait 50MP",
            "Prosesor Snapdragon 8 Gen 2",
            "RAM 12GB + Storage 512GB",
            "Baterai 5000mAh dengan fast charging 100W",
            "Sistem operasi HarmonyOS 4.0"
        ],
        colors: ["Hitam", "Putih", "Biru", "Hijau"]
    },
    freeclip2: {
        name: "HUAWEI FreeClip 2",
        subtitle: "Barely there. Perfectly clear.",
        price: "Rp 2.499.000",
        image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=400&h=300&fit=crop&q=80",
        description: "Earbuds open-ear yang revolusioner dengan desain C-bridge yang nyaman dipakai seharian.",
        specs: [
            "Desain open-ear yang inovatif",
            "Active Noise Cancellation (ANC)",
            "Kualitas audio Hi-Res",
            "Baterai hingga 8 jam (36 jam dengan case)",
            "IP54 water resistant",
            "Dual-device connection",
            "Touch control yang responsif"
        ],
        colors: ["Hitam", "Putih", "Abu-abu"]
    },
    matepad12x: {
        name: "HUAWEI MatePad 12 X",
        subtitle: "Remarkable",
        price: "Rp 9.999.000",
        image: "https://images.unsplash.com/photo-1544244015-0df4b3ffc6b0?w=400&h=300&fit=crop&q=80",
        description: "Tablet premium dengan layar PaperMatte Display untuk pengalaman menulis dan membaca yang luar biasa.",
        specs: [
            "Layar PaperMatte 12 inci, 144Hz",
            "Prosesor Kirin 9000S",
            "RAM 12GB + Storage 256GB",
            "Stylus HUAWEI M-Pencil (3rd Gen)",
            "Keyboard magnetic detachable",
            "Baterai 10050mAh",
            "HarmonyOS 4.0 dengan PC Mode"
        ],
        colors: ["Hitam", "Putih"]
    },
    pura70ultra: {
        name: "HUAWEI Pura 70 Ultra",
        subtitle: "Ultra Photography",
        price: "Rp 18.999.000",
        image: "https://images.unsplash.com/photo-1598327105666-5b89351aff97?w=400&h=300&fit=crop&q=80",
        description: "Flagship smartphone dengan sistem kamera XMAGE Ultra yang menghadirkan fotografi profesional di genggaman Anda.",
        specs: [
            "Layar LTPO OLED 6.8 inci, 120Hz",
            "Kamera utama 50MP dengan sensor 1 inci",
            "Kamera ultra-wide 40MP",
            "Kamera telephoto periscope 50MP, 3.5x optical zoom",
            "Prosesor Kirin 9010",
            "RAM 16GB + Storage 512GB/1TB",
            "Baterai 5200mAh, 100W wired + 80W wireless charging",
            "IP68 water & dust resistant"
        ],
        colors: ["Hitam", "Putih", "Hijau"]
    },
    pura70: {
        name: "HUAWEI Pura 70",
        subtitle: "Pro Photography",
        price: "Rp 12.999.000",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&q=80",
        description: "Smartphone flagship dengan sistem kamera XMAGE yang powerful untuk fotografi sehari-hari.",
        specs: [
            "Layar OLED 6.6 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera ultra-wide 12MP",
            "Kamera telephoto 12MP, 5x optical zoom",
            "Prosesor Kirin 9000S",
            "RAM 12GB + Storage 256GB/512GB",
            "Baterai 4900mAh, 66W fast charging",
            "IP68 water & dust resistant"
        ],
        colors: ["Pink", "Putih", "Hitam"]
    },
    watchultimate: {
        name: "HUAWEI WATCH ULTIMATE",
        subtitle: "Ultimate Design",
        price: "Rp 14.999.000",
        image: "https://images.unsplash.com/photo-1434493789847-2f02dc6ca35d?w=400&h=300&fit=crop&q=80",
        description: "Smartwatch premium dengan material aerospace-grade dan fitur kesehatan komprehensif.",
        specs: [
            "Casing Zirconium-based Liquid Metal",
            "Layar AMOLED 1.5 inci",
            "Sapphire crystal glass",
            "100+ workout modes",
            "ECG & SpO2 monitoring",
            "Baterai hingga 14 hari",
            "Dual-frequency GPS",
            "Water resistant 100m"
        ],
        colors: ["Hitam", "Silver"]
    },
    watchgt4: {
        name: "HUAWEI WATCH GT 4",
        subtitle: "Fashion Forward",
        price: "Rp 3.299.000",
        image: "https://images.unsplash.com/photo-1508685096489-7aacd43bd3b1?w=400&h=300&fit=crop&q=80",
        description: "Smartwatch stylish dengan fitur kesehatan lengkap dan baterai tahan lama.",
        specs: [
            "Layar AMOLED 1.43 inci",
            "Stainless steel casing",
            "100+ workout modes",
            "Heart rate & sleep monitoring",
            "Baterai hingga 14 hari",
            "5ATM water resistant",
            "Bluetooth calling",
            "HarmonyOS compatibility"
        ],
        colors: ["Hijau", "Hitam", "Silver", "Gold"]
    },
    freebuds6i: {
        name: "HUAWEI FreeBuds 6i",
        subtitle: "Intelligent ANC",
        price: "Rp 1.499.000",
        image: "https://images.unsplash.com/photo-1484704849700-f032a568e944?w=400&h=300&fit=crop&q=80",
        description: "Earbuds dengan Active Noise Cancellation yang cerdas dan kualitas audio premium.",
        specs: [
            "Active Noise Cancellation hingga 27dB",
            "Driver dinamis 11mm",
            "Baterai hingga 8 jam (35 jam dengan case)",
            "Fast charging: 10 menit untuk 4 jam",
            "IP54 water & dust resistant",
            "Dual-device connection",
            "Touch control & voice assistant"
        ],
        colors: ["Pink", "Putih", "Hitam"]
    },
    matepadpro11: {
        name: "HUAWEI MatePad 11.5\"S",
        subtitle: "Productivity Redefined",
        price: "Rp 5.999.000",
        image: "https://images.unsplash.com/photo-1561154464-82e9adf32764?w=400&h=300&fit=crop&q=80",
        description: "Tablet serbaguna untuk produktivitas dan entertainment dengan performa tinggi.",
        specs: [
            "Layar FullView 11.5 inci, 120Hz",
            "Prosesor Snapdragon 865",
            "RAM 8GB + Storage 128GB/256GB",
            "Quad speakers dengan Harman Kardon",
            "Stylus M-Pencil support",
            "Baterai 7250mAh",
            "HarmonyOS 4.0",
            "Multi-screen collaboration"
        ],
        colors: ["Purple", "Grey"]
    },
    "nova14pro-red": {
        name: "HUAWEI nova 14 Pro - Red Edition",
        subtitle: "Pro Your Portrait",
        price: "Rp 8.999.000",
        image: "https://images.unsplash.com/photo-1510557880182-3d4d3cba35a5?w=400&h=300&fit=crop&q=80",
        description: "HUAWEI nova 14 Pro dalam warna merah yang elegan dan menawan.",
        specs: [
            "Layar OLED 6.78 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera telephoto portrait 50MP",
            "Prosesor Snapdragon 8 Gen 2",
            "RAM 12GB + Storage 512GB",
            "Baterai 5000mAh dengan fast charging 100W",
            "Warna eksklusif Red Edition"
        ],
        colors: ["Merah"]
    },
    "nova14pro-green": {
        name: "HUAWEI nova 14 Pro - Green Edition",
        subtitle: "Pro Your Portrait",
        price: "Rp 8.999.000",
        image: "https://images.unsplash.com/photo-1574944985070-8f3ebc6b79d2?w=400&h=300&fit=crop&q=80",
        description: "HUAWEI nova 14 Pro dalam warna hijau yang segar dan modern.",
        specs: [
            "Layar OLED 6.78 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera telephoto portrait 50MP",
            "Prosesor Snapdragon 8 Gen 2",
            "RAM 12GB + Storage 512GB",
            "Baterai 5000mAh dengan fast charging 100W",
            "Warna eksklusif Green Edition"
        ],
        colors: ["Hijau"]
    },
    "nova14pro-pink": {
        name: "HUAWEI nova 14 Pro - Pink Edition",
        subtitle: "Pro Your Portrait",
        price: "Rp 8.999.000",
        image: "https://images.unsplash.com/photo-1585060544812-6b45742d762f?w=400&h=300&fit=crop&q=80",
        description: "HUAWEI nova 14 Pro dalam warna pink yang cantik dan stylish.",
        specs: [
            "Layar OLED 6.78 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera telephoto portrait 50MP",
            "Prosesor Snapdragon 8 Gen 2",
            "RAM 12GB + Storage 512GB",
            "Baterai 5000mAh dengan fast charging 100W",
            "Warna eksklusif Pink Edition"
        ],
        colors: ["Pink"]
    },
    "nova14pro-brown": {
        name: "HUAWEI nova 14 Pro - Brown Edition",
        subtitle: "Pro Your Portrait",
        price: "Rp 8.999.000",
        image: "https://images.unsplash.com/photo-1603921326210-6edd2d60ca68?w=400&h=300&fit=crop&q=80",
        description: "HUAWEI nova 14 Pro dalam warna coklat yang elegan dan premium.",
        specs: [
            "Layar OLED 6.78 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera telephoto portrait 50MP",
            "Prosesor Snapdragon 8 Gen 2",
            "RAM 12GB + Storage 512GB",
            "Baterai 5000mAh dengan fast charging 100W",
            "Warna eksklusif Brown Edition"
        ],
        colors: ["Coklat"]
    },
    mate60pro: {
        name: "HUAWEI Mate 60 Pro",
        subtitle: "Extraordinary",
        price: "Rp 16.999.000",
        image: "https://images.unsplash.com/photo-1511707171634-5f897ff02aa9?w=400&h=300&fit=crop&q=80",
        description: "Flagship smartphone dengan teknologi satelit dan kamera XMAGE yang powerful.",
        specs: [
            "Layar LTPO OLED 6.82 inci, 120Hz",
            "Kamera utama 50MP dengan OIS",
            "Kamera ultra-wide 12MP",
            "Kamera telephoto 48MP, 3.5x optical zoom",
            "Prosesor Kirin 9000S",
            "RAM 12GB + Storage 512GB",
            "Baterai 5000mAh, 88W fast charging",
            "Konektivitas satelit dua arah"
        ],
        colors: ["Hitam", "Putih", "Hijau", "Ungu"]
    },
    freebudspro3: {
        name: "HUAWEI FreeBuds Pro 3",
        subtitle: "Pure Sound",
        price: "Rp 2.999.000",
        image: "https://images.unsplash.com/photo-1590658268037-6bf12165a8df?w=400&h=300&fit=crop&q=80",
        description: "Earbuds premium dengan ANC adaptif dan kualitas audio Hi-Res.",
        specs: [
            "Active Noise Cancellation hingga 47dB",
            "Driver quad-magnet 11mm",
            "Hi-Res Audio certified",
            "Baterai hingga 6.5 jam (31 jam dengan case)",
            "IP54 water resistant",
            "Wireless charging support",
            "Triple-device connection"
        ],
        colors: ["Silver", "Hijau", "Krem"]
    },
    supercharger: {
        name: "HUAWEI SuperCharge 100W",
        subtitle: "Fast Charging",
        price: "Rp 599.000",
        image: "https://images.unsplash.com/photo-1583863788434-e58a36330cf0?w=400&h=300&fit=crop&q=80",
        description: "Charger super cepat 100W dengan teknologi keamanan berlapis.",
        specs: [
            "Output maksimal 100W",
            "USB-C port",
            "Multi-protocol support",
            "Proteksi overheat",
            "Proteksi overcurrent",
            "Compact design",
            "Universal compatibility"
        ],
        colors: ["Putih"]
    },
    matebookxpro: {
        name: "HUAWEI MateBook X Pro",
        subtitle: "Ultimate Productivity",
        price: "Rp 24.999.000",
        image: "https://images.unsplash.com/photo-1496181133206-80ce9b88a853?w=400&h=300&fit=crop&q=80",
        description: "Laptop premium ultra-thin dengan layar touchscreen 3K dan performa tinggi.",
        specs: [
            "Layar LTPS 14.2 inci, 3120x2080, 90Hz",
            "Intel Core i7-1360P",
            "RAM 16GB LPDDR5",
            "SSD 1TB NVMe",
            "Intel Iris Xe Graphics",
            "Baterai 60Wh",
            "Berat 1.26kg",
            "Thunderbolt 4 ports"
        ],
        colors: ["Space Grey", "Mystic Silver"]
    },
    matebook14: {
        name: "HUAWEI MateBook 14",
        subtitle: "Portable Performance",
        price: "Rp 14.999.000",
        image: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=400&h=300&fit=crop&q=80",
        description: "Laptop 14 inci dengan layar 2K FullView dan performa seimbang.",
        specs: [
            "Layar IPS 14 inci, 2160x1440",
            "Intel Core i5-1240P",
            "RAM 16GB",
            "SSD 512GB",
            "Intel Iris Xe Graphics",
            "Baterai 56Wh",
            "Berat 1.49kg",
            "Multi-screen collaboration"
        ],
        colors: ["Space Grey", "Mystic Silver"]
    },
    watchfit3: {
        name: "HUAWEI WATCH FIT 3",
        subtitle: "Slim & Smart",
        price: "Rp 1.999.000",
        image: "https://images.unsplash.com/photo-1579586337278-3befd40fd17a?w=400&h=300&fit=crop&q=80",
        description: "Smartwatch slim dengan layar AMOLED besar dan fitur kesehatan lengkap.",
        specs: [
            "Layar AMOLED 1.82 inci",
            "Ketebalan 9.9mm",
            "100+ workout modes",
            "Heart rate & SpO2 monitoring",
            "Sleep tracking",
            "Baterai hingga 10 hari",
            "5ATM water resistant",
            "Quick workout animations"
        ],
        colors: ["Hitam", "Pink", "Putih", "Hijau"]
    },
    band8: {
        name: "HUAWEI Band 8",
        subtitle: "Affordable Fitness",
        price: "Rp 599.000",
        image: "https://images.unsplash.com/photo-1557438159-51eec7a6c9e8?w=400&h=300&fit=crop&q=80",
        description: "Fitness band terjangkau dengan fitur kesehatan esensial dan baterai tahan lama.",
        specs: [
            "Layar AMOLED 1.47 inci",
            "Ultra-thin 8.99mm",
            "100+ workout modes",
            "Heart rate monitoring",
            "Sleep tracking",
            "Baterai hingga 14 hari",
            "5ATM water resistant",
            "Fast charging"
        ],
        colors: ["Hitam", "Pink", "Hijau", "Biru"]
    }
};

// Fungsi untuk menampilkan modal
function showProductDetail(productId) {
    const product = products[productId];
    if (!product) return;

    const modal = document.getElementById('productModal');
    const modalBody = document.getElementById('modalBody');

    // Generate HTML untuk detail produk
    let specsHTML = '<ul>';
    product.specs.forEach(spec => {
        specsHTML += `<li>${spec}</li>`;
    });
    specsHTML += '</ul>';

    let colorsHTML = '<p><strong>Pilihan Warna:</strong> ' + product.colors.join(', ') + '</p>';

    modalBody.innerHTML = `
        <h2>${product.name}</h2>
        <p style="font-size: 18px; color: #666; margin-bottom: 20px;">${product.subtitle}</p>
        <img src="${product.image}" alt="${product.name}" class="modal-product-image">
        <h3 style="color: #e63946; font-size: 28px;">${product.price}</h3>
        <p style="font-size: 16px; margin: 20px 0;">${product.description}</p>
        <h3>Spesifikasi:</h3>
        ${specsHTML}
        ${colorsHTML}
        <button class="buy-button" onclick="buyProduct('${product.name}')">Beli Sekarang</button>
    `;

    modal.style.display = 'block';
}

// Fungsi untuk menutup modal
function closeModal() {
    const modal = document.getElementById('productModal');
    modal.style.display = 'none';
}

// Fungsi untuk simulasi pembelian
function buyProduct(productName) {
    alert(`Terima kasih! Anda akan diarahkan ke halaman pembelian untuk ${productName}`);
    // Di sini bisa ditambahkan redirect ke halaman checkout
}

// Event listeners
document.addEventListener('DOMContentLoaded', function() {
    // Tambahkan event listener untuk semua product cards
    const productCards = document.querySelectorAll('[data-product]');
    productCards.forEach(card => {
        card.addEventListener('click', function() {
            const productId = this.getAttribute('data-product');
            showProductDetail(productId);
        });
    });

    // Event listener untuk tombol close
    const closeBtn = document.querySelector('.close');
    closeBtn.addEventListener('click', closeModal);

    // Event listener untuk klik di luar modal
    window.addEventListener('click', function(event) {
        const modal = document.getElementById('productModal');
        if (event.target === modal) {
            closeModal();
        }
    });

    // Event listener untuk tombol ESC
    document.addEventListener('keydown', function(event) {
        if (event.key === 'Escape') {
            closeModal();
        }
    });

    // Smooth scroll untuk navigasi
    document.querySelectorAll('nav a').forEach(anchor => {
        anchor.addEventListener('click', function(e) {
            e.preventDefault();
            const targetId = this.getAttribute('href');
            const targetSection = document.querySelector(targetId);
            if (targetSection) {
                targetSection.scrollIntoView({
                    behavior: 'smooth',
                    block: 'start'
                });
            }
        });
    });
});
