document.addEventListener("DOMContentLoaded", function () {

  /* ================= ELEMENTS ================= */
  const chooseArea = document.getElementById("chooseArea");
  const buySection = document.getElementById("buySection");
  const houseGrid = document.getElementById("houseGrid");
  const areaName = document.getElementById("areaName");
  const backBtn = document.querySelector(".back-btn");

  const houseInfo = document.getElementById("houseInfoLayout");
  const carouselImages = document.getElementById("carouselImages");
  const carouselDots = document.getElementById("carouselDots");

  const infoTitle = document.getElementById("infoTitle");
  const infoBilik = document.getElementById("infoBilik");
  const infoTandas = document.getElementById("infoTandas");
  const infoSaiz = document.getElementById("infoSaiz");
  const infoHarga = document.getElementById("infoHarga");

  let currentArea = null;
  let currentView = "choose"; // choose → list → info

  /* ================= DATA ================= */
  const houses = {
    "johor-bahru": [
      {
        images: ["img/johorbahru/jb1.jpg","img/johorbahru/jb2.jpg"],
        bilik: 3,
        tandas: 2,
        saiz: "1500 sqft",
        harga: "RM450,000"
      }
    ],
    "pasir-gudang": [
      {
        images: ["img/pasirgudang/pg1.jpg"],
        bilik: 4,
        tandas: 3,
        saiz: "1800 sqft",
        harga: "RM520,000"
      }
    ],
    "skudai": [
      {
        images: ["img/rumah1.jpg"],
        bilik: 4,
        tandas: 3,
        saiz: "1800 sqft",
        harga: "RM520,000"
      }
    ],
    "kulai": []
  };

  /* ================= AREA BUTTON ================= */
  document.querySelectorAll(".location-grid button").forEach(btn => {
    btn.addEventListener("click", () => {
      currentArea = btn.dataset.area;
      areaName.textContent = btn.textContent;

      chooseArea.classList.add("hidden");
      buySection.classList.remove("hidden");

      showHouseList();
      window.scrollTo({ top: buySection.offsetTop - 80, behavior: 'smooth' });
    });
  });

  /* ================= SHOW HOUSE LIST ================= */
  function showHouseList() {
    currentView = "list";
    houseGrid.style.display = "grid";
    houseInfo.style.display = "none";
    houseGrid.innerHTML = "";

    const data = houses[currentArea];
    if (!data || data.length === 0) {
      const msg = document.createElement("div");
      msg.textContent = "Maaf, rumah untuk disini belum tersedia lagi.";
      msg.style.color = "#ffd200";
      msg.style.fontWeight = "700";
      msg.style.fontSize = "18px";
      msg.style.textAlign = "center";
      msg.style.gridColumn = "1 / -1";
      houseGrid.appendChild(msg);
      return;
    }

    data.forEach((house, index) => {
      const card = document.createElement("div");
      card.className = "house-card";

      const img = document.createElement("img");
      img.src = house.images[0];

      const label = document.createElement("div");
      label.className = "house-label";
      label.textContent = "Single Storey @ " + areaName.textContent;

      card.appendChild(img);
      card.appendChild(label);
      houseGrid.appendChild(card);

      setTimeout(() => card.classList.add("show"), index * 100);

      card.addEventListener("click", () => showHouseInfo(house));
    });
  }

  /* ================= SHOW HOUSE INFO ================= */
  function showHouseInfo(house) {
    currentView = "info";
    houseGrid.style.display = "none";
    houseInfo.style.display = "flex";

    carouselImages.innerHTML = "";
    carouselDots.innerHTML = "";

    house.images.forEach((src, i) => {
      const img = document.createElement("img");
      img.src = src;
      if (i === 0) img.classList.add("active");
      carouselImages.appendChild(img);

      const dot = document.createElement("span");
      if (i === 0) dot.classList.add("active");
      carouselDots.appendChild(dot);

      dot.addEventListener("click", () => changeSlide(i));
    });

    infoTitle.textContent = areaName.textContent;
    infoBilik.textContent = "Bilik: " + house.bilik;
    infoTandas.textContent = "Tandas: " + house.tandas;
    infoSaiz.textContent = "Saiz: " + house.saiz;
    infoHarga.textContent = "Harga: " + house.harga;
  }

  /* ================= BACK BUTTON ================= */
  backBtn.addEventListener("click", () => {
    if (currentView === "info") {
      showHouseList();
    } else if (currentView === "list") {
      buySection.classList.add("hidden");
      chooseArea.classList.remove("hidden");
      currentView = "choose";
    }
  });

  /* ================= SLIDER FUNCTION ================= */
  function changeSlide(index) {
    const imgs = carouselImages.querySelectorAll("img");
    const dots = carouselDots.querySelectorAll("span");

    imgs.forEach(img => img.classList.remove("active"));
    dots.forEach(dot => dot.classList.remove("active"));

    imgs[index].classList.add("active");
    dots[index].classList.add("active");
  }

  /* ================= CALCULATOR ================= */
  const calcBtn = document.querySelector(".calc-btn");
  const calcBox = document.querySelector(".calc-box");
  const resultBox = document.querySelector(".calc-result");

  calcBtn.addEventListener("click", function() {
    const inputs = calcBox.querySelectorAll("input");
    const propertyPrice = parseFloat(inputs[0].value);
    const downPayment = parseFloat(inputs[1].value);

    if (isNaN(propertyPrice) || isNaN(downPayment)) {
      alert("Sila masukkan nombor yang sah!");
      return;
    }

    const loanAmount = propertyPrice - downPayment;
    const interestRateAnnual = 0.04;
    const loanYears = 30;

    const r = interestRateAnnual / 12;
    const n = loanYears * 12;

    const monthly = (loanAmount * r * Math.pow(1+r, n)) / (Math.pow(1+r, n) - 1);

    resultBox.textContent = `Anggaran bayaran bulanan: RM ${monthly.toFixed(2)}`;
  });

  /* ================= NAV LINK JUAL RUMAH ================= */
  document.querySelector('a[href="#chooseArea"]').addEventListener("click", function(e) {
    e.preventDefault();
    chooseArea.classList.remove("hidden");
    buySection.classList.add("hidden");
    currentView = "choose";
    window.scrollTo({ top: chooseArea.offsetTop - 80, behavior: 'smooth' });
  });

});
