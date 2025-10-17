// === DATA MAKANAN & MINUMAN PER DAERAH ===
const foods = {
  Jatim: [
    {
      name: "Rawon",
      img: "assets/makanan/Rawon.Jpeg",
      desc: "Sup daging berkuah hitam khas Jawa Timur yang gurih dengan bumbu kluwek."
    },
    {
      name: "Rujak Cingur",
      img: "assets/makanan/rujak cingur.Jpeg",
      desc: "Campuran sayuran, tahu, tempe, dan irisan cingur sapi dengan bumbu petis khas Surabaya."
    },
    {
      name: "Lontong Balap",
      img: "assets/makanan/lontong balap.Jpeg",
      desc: "Lontong, tahu, kecambah, dan lentho disiram kuah gurih khas Surabaya."
    },
    {
      name: "Tahu Tek",
      img: "assets/makanan/tahu tek.Jpeg",
      desc: "Tahu goreng, kentang, dan lontong dengan saus petis kacang gurih."
    }
  ],
  Jateng: [
    {
      name: "Gudeg",
      img: "https://visitingjogja.jogjaprov.go.id/en/wp-content/uploads/2022/09/gudeg_@aetandjournal.jpg",
      desc: "Masakan nangka muda manis dengan santan, khas Yogyakarta dan Solo."
    },
    {
      name: "Soto Kudus",
      img: "https://2.bp.blogspot.com/-MmuDOoHZRzs/V95_CXRIorI/AAAAAAAABB0/urV2n2TR33wcBvErNHvJWKoK8TTUhg0gACLcB/s1600/Soto%2Bkudus.jpg",
      desc: "Soto ayam berkuah bening dengan rempah ringan khas Kudus."
    },
    {
      name: "Garang Asem",
      img: "https://cdn.idntimes.com/content-images/community/2022/03/fromandroid-2bf4c6ef9a11f2f7b12230d0ad23b6fa.jpg",
      desc: "Ayam dimasak asam pedas dengan tomat hijau dalam bungkus daun pisang."
    },
    {
      name: "Tahu Petis Semarang",
      img: "https://kulinerkota.com/wp-content/uploads/2020/09/tahu-petis-768x512.jpg",
      desc: "Tahu goreng berisi petis gurih manis khas Semarang."
    },
    {
      name: "Wedang Ronde",
      img: "https://tse2.mm.bing.net/th/id/OIP.OhsJ7Q72mWDCEXC5bPNO0AAAAA?cb=12&rs=1&pid=ImgDetMain&o=7&rm=3",
      desc: "Minuman hangat dengan bola ketan isi kacang dan jahe manis."
    }
  ],

  Jabar: [
        {
      name: "Seblak",
      img: "assets/makanan/seblak.Jpeg",
      desc: "Makanan pedas kenyal dari kerupuk basah, telur, dan bumbu khas Bandung."
    },
    {
      name: "Nasi Tutug Oncom",
      img: "assets/makanan/nasi tutug oncom.Jpeg",
      desc: "Nasi dicampur oncom bakar dengan lauk sederhana khas Tasikmalaya."
    },
    {
      name: "Surabi Bandung",
      img: "assets/makanan/surabi bandung.Jpeg",
      desc: "Pancake tradisional dari tepung beras dan santan, bisa manis atau gurih."
    },
    {
      name: "Lotek",
      img: "assets/makanan/lotek.Jpeg",
      desc: "Sayuran rebus dengan bumbu kacang dan kencur, mirip gado-gado."
    },
  ],

  Jakarta: [
    {
      name: "Kerak Telor",
      img: "assets/makanan/kerak telor.jpeg",
      desc: "Makanan khas Betawi dari beras ketan, telur, dan ebi sangrai."
    },
    {
      name: "Soto Betawi",
      img: "assets/makanan/soto betawi.jpeg",
      desc: "Soto dengan kuah santan gurih dan potongan daging sapi atau jeroan."
    },
    {
      name: "Nasi Uduk",
      img: "assets/makanan/nasi uduk.jpeg",
      desc: "Nasi gurih dimasak dengan santan dan rempah, disajikan dengan lauk beragam."
    },
    {
      name: "Gado-Gado Betawi",
      img: "assets/makanan/gado-gado betawi.jpeg",
      desc: "Sayur rebus, tahu, tempe, dan lontong disiram saus kacang kental."
    },

  ],

  Kalimantan: [
    {
      name: "Soto Banjar",
      img: "assets/makanan/soto banjar.Jpeg",
      desc: "Soto ayam berkuah bening dengan aroma rempah kuat khas Banjarmasin."
    },
    {
      name: "Ketupat Kandangan",
      img: "assets/makanan/ketupat kandangan.Jpeg",
      desc: "Ketupat dengan ikan haruan panggang dan kuah santan gurih."
    },
    {
      name: "Juhu Singkah",
      img: "assets/makanan/juhu singkah.Jpeg",
      desc: "Sayur rotan muda khas suku Dayak dengan cita rasa unik dan sedikit pahit."
    },
    {
      name: "Ikan Baung Bakar",
      img: "assets/makanan/ikan baung bakar.Jpeg",
      desc: "Ikan sungai khas Kalimantan yang dibakar dengan bumbu pedas manis."
    },
    {
      name: "Es Lidah Buaya",
      img: "assets/makanan/es lidah buaya.Jpeg",
      desc: "Minuman segar dari potongan lidah buaya dan sirup manis khas Pontianak."
    }
  ],

  Sumatera: [
    {
      name: "Rendang",
      img: "assets/makanan/Rendang.Jpeg",
      desc: "Daging sapi dimasak lama dengan santan dan rempah, khas Minangkabau."
    },
    {
      name: "Mie Aceh",
      img: "assets/makanan/mie aceh.Jpeg",
      desc: "Mie tebal pedas dengan potongan daging sapi atau seafood khas Aceh."
    },
    {
      name: "Pempek",
      img: "assets/makanan/Pempek.Jpeg",
      desc: "Olahan ikan dan sagu yang digoreng, disajikan dengan kuah cuka pedas khas Palembang."
    },
    {
      name: "Bika Ambon",
      img: "assets/makanan/bika ambon.Jpeg",
      desc: "Kue bertekstur kenyal dan lembut dengan aroma pandan dan serai."
    },
    {
      name: "Teh Talua",
      img: "assets/makanan/teh talua.Jpeg",
      desc: "Minuman tradisional dari teh, kuning telur, dan gula khas Sumatera Barat."
    }
  ],

  Sulawesi: [
    {
      name: "Coto Makassar",
      img: "assets/makanan/coto makassar.Jpeg",
      desc: "Sup daging sapi dengan kuah kacang yang gurih khas Makassar."
    },
    {
      name: "Pallubasa",
      img: "assets/makanan/pallubassa.Jpeg",
      desc: "Mirip Coto Makassar, tapi disajikan dengan kelapa parut sangrai."
    },
    {
      name: "Konro Bakar",
      img: "assets/makanan/konro bakar.Jpeg",
      desc: "Iga sapi bakar dengan saus kacang pedas manis khas Sulawesi Selatan."
    },
    {
      name: "Panada",
      img: "assets/makanan/panada.Jpeg",
      desc: "Roti goreng isi ikan cakalang pedas khas Manado."
    },
    {
      name: "Es Pisang Ijo",
      img: "assets/makanan/es pisang ijo.Jpeg",
      desc: "Pisang dibungkus adonan hijau dengan es serut dan sirup manis."
    }
  ],

  Papua: [
    {
      name: "Ikan Kuah Kuning",
      img: "assets/makanan/ikan kuah kuning.Jpeg",
      desc: "Ikan dimasak dengan bumbu kunyit dan rempah yang segar."
    },
    {
      name: "Sagu Lempeng",
      img: "assets/makanan/sagu lempeng.Jpeg",
      desc: "Kue tradisional dari sagu yang dipanggang hingga renyah."
    },
    {
      name: "Udang Selingkuh",
      img: "assets/makanan/udang selingkuh.Jpeg",
      desc: "Udang besar khas Wamena yang disebut ‘selingkuh’ karena bentuknya unik."
    },
    {
      name: "Kopi Wamena",
      img: "assets/makanan/kopi wamena.Jpeg",
      desc: "Kopi arabika khas pegunungan Papua dengan cita rasa lembut dan harum."
    }
  ],

  Madura: [
    {
      name: "Sate Madura",
      img: "assets/makanan/sate madura.jpeg",
      desc: "Sate ayam dengan bumbu kacang kental dan kecap manis khas Madura."
    },
    {
      name: "Nasi Serpang",
      img: "assets/makanan/nasi serpang.jpeg",
      desc: "Nasi dengan aneka lauk seperti ayam suwir, dendeng, dan sambal terasi."
    },
    {
      name: "Kaldu Kokot",
      img: "assets/makanan/kaldu kokot.jpeg",
      desc: "Sup kaki sapi dengan kuah kaldu kental khas Sumenep."
    },
    {
      name: "Lorjuk Goreng",
      img: "assets/makanan/lorjuk goreng.jpeg",
      desc: "Kerang lorjuk khas Madura yang digoreng renyah dengan bumbu gurih."
    },
  ]
};

// === FUNGSI MENAMPILKAN MAKANAN BERDASARKAN DAERAH ===
function showFood(region) {
  const container = document.getElementById("foodContainer");
  container.innerHTML = "";

  foods[region].forEach(food => {
    const card = document.createElement("div");
    card.className = "food-card";
    card.innerHTML = `
      <img src="${food.img}" alt="${food.name}">
      <h3>${food.name}</h3>
      <p>${food.desc}</p>
    `;
    container.appendChild(card);
  });
}

// === FORM KONTAK ===
const form = document.getElementById("contactForm");
const message = document.getElementById("formMessage");

if (form) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    message.textContent = "Terima kasih! Pesan Anda telah dikirim. 😊";
    message.style.color = "#6b8e23";
    form.reset();
  });
}

// === TOMBOL SCROLL KE SECTION PILIHAN DAERAH ===
const exploreBtn = document.getElementById("exploreBtn");
if (exploreBtn) {
  exploreBtn.addEventListener("click", () => {
    document.getElementById("regionSection").scrollIntoView({ behavior: "smooth" });
  });
}

// === ANIMASI SCROLL FADE-IN UNTUK CARD ===
const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.style.opacity = 1;
      entry.target.style.transform = "translateY(0)";
    }
  });
}, { threshold: 0.2 });

document.querySelectorAll(".food-card, .top-cards .food-card").forEach(card => {
  card.style.opacity = 0;
  card.style.transform = "translateY(20px)";
  observer.observe(card);
});

// Highlight menu aktif otomatis berdasarkan halaman
document.addEventListener("DOMContentLoaded", () => {
  const currentPage = window.location.pathname.split("/").pop(); // ambil nama file halaman
  const navLinks = document.querySelectorAll(".nav-links a");

  navLinks.forEach(link => {
    if (link.getAttribute("href") === currentPage) {
      link.classList.add("active");
    } else {
      link.classList.remove("active");
    }
  });
});
