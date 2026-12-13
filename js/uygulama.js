// Karanlık / Aydınlık mod (localStorage destekli)
const temaDugme = document.querySelector("#tema");

const ayIkon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const gunesIkon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;

if (localStorage.getItem("tema") === "karanlik") {
    document.body.classList.add("karanlik");
    temaDugme.innerHTML = gunesIkon;
} else {
    temaDugme.innerHTML = ayIkon;
}

temaDugme.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");

    if (document.body.classList.contains("karanlik")) {
        temaDugme.innerHTML = gunesIkon;
        localStorage.setItem("tema", "karanlik");
    } else {
        temaDugme.innerHTML = ayIkon;
        localStorage.setItem("tema", "aydinlik");
    }
});

// Mobil menü

// menuDugme düğmesini bulup değişkene atama
const menuDugme = document.querySelector("#menuDugme");
const menu = document.querySelector("nav");

// Düğmeye her tıklandığında içindeki fonksiyon çalışsın
menuDugme.addEventListener("click", function () {
    menu.classList.toggle("acik");

    if (menu.classList.contains("acik")) {
        menuDugme.textContent = "✕";
    } 
    else {
        menuDugme.textContent = "☰";
    }
});


// Form doğrulama ve localStorage yorum kaydı
const yorumFormu = document.querySelector("#yorumFormu");

if (yorumFormu) {
    const adInput = document.querySelector("#adsoyad");
    const favoriSelect = document.querySelector("#favori");
    const yorumInput = document.querySelector("#yorum");
    const adHata = document.querySelector("#adHata");
    const yorumHata = document.querySelector("#yorumHata");
    const formMesaj = document.querySelector("#formMesaj");
    const yorumListesi = document.querySelector("#yorumListesi");

    let yorumlar = JSON.parse(localStorage.getItem("ziyaretciYorumlari")) || [];

    function yorumlariGoster() {
        yorumListesi.innerHTML = "";

        if (yorumlar.length === 0) {
            const bosMesaj = document.createElement("p");
            bosMesaj.className = "yorum-bos";
            bosMesaj.textContent = "Henüz yorum yapılmamış. İlk yorumu siz bırakın!";
            yorumListesi.appendChild(bosMesaj);
            return;
        }

        yorumlar.forEach(function (kayit) {
            const kart = document.createElement("article");
            kart.className = "yorum-kart";

            const ust = document.createElement("div");
            ust.className = "yorum-ust";

            const isim = document.createElement("strong");
            isim.textContent = kayit.ad;

            const tarih = document.createElement("span");
            tarih.className = "yorum-tarih";
            tarih.textContent = kayit.tarih;

            ust.appendChild(isim);
            ust.appendChild(tarih);

            const bilgi = document.createElement("p");
            bilgi.className = "yorum-bilgi";
            bilgi.textContent = `Ziyaret Amacı: ${kayit.amac} | Favori Yer: ${kayit.favori}`;

            const metin = document.createElement("p");
            metin.className = "yorum-metin";
            metin.textContent = kayit.yorum;

            kart.appendChild(ust);
            kart.appendChild(bilgi);
            kart.appendChild(metin);

            yorumListesi.appendChild(kart);
        });
    }

    yorumlariGoster();

    yorumFormu.addEventListener("submit", function (e) {
        e.preventDefault();

        const ad = adInput.value.trim();
        const yorum = yorumInput.value.trim();
        let gecerli = true;

        adInput.classList.remove("hata");
        yorumInput.classList.remove("hata");
        adHata.textContent = "";
        yorumHata.textContent = "";
        formMesaj.textContent = "";
        formMesaj.className = "";

        if (ad.length < 3) {
            adInput.classList.add("hata");
            adHata.textContent = "Ad soyad en az 3 karakter olmalıdır.";
            gecerli = false;
        }

        if (yorum.length < 10) {
            yorumInput.classList.add("hata");
            yorumHata.textContent = "Yorumunuz en az 10 karakter olmalıdır.";
            gecerli = false;
        }

        if (gecerli) {
            const seciliAmac = document.querySelector('input[name="amac"]:checked');
            const amacMetin = seciliAmac && seciliAmac.value === "ogrenci" ? "Öğrencilik / Eğitim" : "Turistik Gezi";
            const favoriMetin = favoriSelect.options[favoriSelect.selectedIndex].text;

            const yeniYorum = {
                ad: ad,
                amac: amacMetin,
                favori: favoriMetin,
                yorum: yorum,
                tarih: new Date().toLocaleDateString("tr-TR")
            };

            yorumlar.unshift(yeniYorum);
            localStorage.setItem("ziyaretciYorumlari", JSON.stringify(yorumlar));
            yorumlariGoster();

            formMesaj.textContent = "Teşekkürler, yorumunuz kaydedildi!";
            formMesaj.classList.add("mesaj-basari");
            yorumFormu.reset();
        }
    });
}


// Ana sayfa slider
const sliderRay = document.querySelector(".slider-ray");

if (sliderRay) {
    const slaytlar = document.querySelectorAll(".slayt");
    const oncekiBtn = document.querySelector("#oncekiSlayt");
    const sonrakiBtn = document.querySelector("#sonrakiSlayt");
    let indeks = 0;

    function slaytiGoster(yeniIndeks) {
        if (yeniIndeks >= slaytlar.length) {
            indeks = 0;
        } else if (yeniIndeks < 0) {
            indeks = slaytlar.length - 1;
        } else {
            indeks = yeniIndeks;
        }
        sliderRay.style.transform = `translateX(-${indeks * 100}%)`;
    }

    let zamanlayici = setInterval(function () {
        slaytiGoster(indeks + 1);
    }, 4000);

    function sayaciSifirla() {
        clearInterval(zamanlayici);
        zamanlayici = setInterval(function () {
            slaytiGoster(indeks + 1);
        }, 4000);
    }

    sonrakiBtn.addEventListener("click", function () {
        slaytiGoster(indeks + 1);
        sayaciSifirla();
    });

    oncekiBtn.addEventListener("click", function () {
        slaytiGoster(indeks - 1);
        sayaciSifirla();
    });
}