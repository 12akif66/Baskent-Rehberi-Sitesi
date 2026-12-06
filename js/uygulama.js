// Karanlık / Aydınlık mod
const temaDugme = document.querySelector("#tema");

const ayIkon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"/></svg>`;
const gunesIkon = `<svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="5"/><path d="M12 1v2M12 21v2M4.22 4.22l1.42 1.42M18.36 18.36l1.42 1.42M1 12h2M21 12h2M4.22 19.78l1.42-1.42M18.36 5.64l1.42-1.42"/></svg>`;

temaDugme.innerHTML = ayIkon;

temaDugme.addEventListener("click", function () {
    document.body.classList.toggle("karanlik");

    if (document.body.classList.contains("karanlik")) {
        temaDugme.innerHTML = gunesIkon;
    } else {
        temaDugme.innerHTML = ayIkon;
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


// Form doğrulama
const yorumFormu = document.querySelector("#yorumFormu");

if (yorumFormu) {
    const adInput = document.querySelector("#adsoyad");
    const yorumInput = document.querySelector("#yorum");
    const adHata = document.querySelector("#adHata");
    const yorumHata = document.querySelector("#yorumHata");
    const formMesaj = document.querySelector("#formMesaj");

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
            formMesaj.textContent = "Teşekkürler, yorumunuz alındı!";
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