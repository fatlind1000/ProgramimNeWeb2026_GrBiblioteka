// KONTAKTI – Gjejmë formularin, fushën e mesazhit dhe përgjigjen.
const formulari = document.querySelector("form");
const mesazhi = document.querySelector("#mesazhi");
const rezultati = document.querySelector("#rezultati");

function kontrolloFormularin(event) {
  // Qëndrojmë në faqe pa dërguar të dhënat.
  event.preventDefault();

  // trim() heq hapësirat në skaje. length numëron karakteret.
  const teksti = mesazhi.value.trim();
  if (teksti.length < 10) {
    rezultati.textContent = "Shkruaj të paktën 10 karaktere.";
  } else {
    rezultati.textContent = "Formulari është në rregull. Mesazhi nuk u dërgua.";
  }
}

formulari.addEventListener("submit", kontrolloFormularin);

// Kur dikush ndryshon një fushë, pastrojmë përgjigjen e vjetër.
formulari.addEventListener("input", function () {
  rezultati.textContent = "";
});
