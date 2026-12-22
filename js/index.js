// BALLINA – Gjejmë fushën e ditëve dhe paragrafin e përgjigjes.
const dite = document.querySelector("#dite");
const totali = document.querySelector("#totali");

function llogaritFaqet() {
  // checkValidity() kontrollon kushtet e fushës në HTML.
  if (dite.checkValidity()) {
    // Number e kthen vlerën në numër. Shumëzojmë ditët me 10.
    const faqe = Number(dite.value) * 10;
    totali.textContent = "Këtë javë do të lexosh " + faqe + " faqe.";
  } else {
    totali.textContent = "Shkruaj një numër të plotë nga 1 deri në 7.";
  }
}

// input ndodh kur shkruajmë ose fshijmë një numër.
dite.addEventListener("input", llogaritFaqet);
