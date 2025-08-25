const harcamaAdInput = document.getElementById("harcamaAd");
const harcamaTutarInput = document.getElementById("harcamaTutar");
const ekleBtn = document.getElementById("ekleBtn");
const harcamaListesi = document.getElementById("harcamaListesi");
const toplamGoster = document.getElementById("toplamGoster");

let harcamalar = [];

ekleBtn.addEventListener("click", () => {
    const ad = harcamaAdInput.value.trim();
    const tutar = parseFloat(harcamaTutarInput.value);

    if (ad !== "" && !isNaN(tutar) && tutar > 0) {
        harcamalar.push({ ad, tutar });
        harcamaAdInput.value = "";
        harcamaTutarInput.value = "";
        guncelleListe();
    } else {
        alert("Lütfen geçerli bir ad ve tutar girin.");
    }
});

function guncelleListe() {
    harcamaListesi.innerHTML = "";
    let toplam = 0;

    harcamalar.forEach((item, index) => {
        toplam += item.tutar;

        const div = document.createElement("div");
        div.className = "liste-item";
        div.innerHTML = `
      ${item.ad} - ${item.tutar} ₺
      <button onclick="silHarcama(${index})">Sil</button>
    `;
        harcamaListesi.appendChild(div);
    });

    toplamGoster.textContent = `Toplam: ${toplam} ₺`;
}

function silHarcama(index) {
    harcamalar.splice(index, 1);
    guncelleListe();
}
