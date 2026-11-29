// tema düğmesini bulup değişkene atama
const temaDugmesi = document.querySelector("#tema");

// Düğmeye her tıklandığında içindeki fonksiyon çalışsın
temaDugmesi.addEventListener("click", function () {

    // body etiketinde karanlik sınıfı yoksa ekle, varsa çıkar
    document.body.classList.toggle("karanlik");

    // Düğmenin yazısını o anki duruma göre değiştirir
    if (document.body.classList.contains("karanlik")) {
        temaDugmesi.textContent = "Aydınlık";
    } 
    else {
        temaDugmesi.textContent = "Karanlık";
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