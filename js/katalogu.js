// KATALOGU – Gjejmë fushën, gjashtë kartelat dhe mesazhin.
const kerkimi = document.querySelector("#kerko");
const librat = document.querySelectorAll("article");
const bosh = document.querySelector("#bosh");

function kerkoLibra() {
  // Heqim hapësirat në skaje dhe përdorim shkronja të vogla.
  const fjala = kerkimi.value.trim().toLowerCase();
  let rezultate = 0;

  // Lexojmë titullin e secilit libër me radhë.
  for (const libri of librat) {
    const titulli = libri.querySelector("h2").textContent.toLowerCase();

    // Nëse fusha është bosh, çdo titull përmban tekstin bosh.
    if (titulli.includes(fjala)) {
      libri.hidden = false;
      rezultate++;
    } else {
      libri.hidden = true;
    }
  }

  // Mesazhin e fshehim kur kemi të paktën një rezultat.
  bosh.hidden = rezultate > 0;
}

kerkimi.addEventListener("input", kerkoLibra);
