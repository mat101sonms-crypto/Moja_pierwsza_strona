// ===== 1. Przełączanie zakładek =====
const zakladki = document.querySelectorAll(".zakladka");
const panele = document.querySelectorAll(".panel");

function pokazZakladke(id) {
  zakladki.forEach((z) => z.classList.toggle("aktywna", z.dataset.cel === id));
  panele.forEach((p) => p.classList.toggle("widoczny", p.id === id));
  if (id === "o-mnie") uruchomLiczniki();
}

zakladki.forEach((z) => {
  z.addEventListener("click", () => {
    pokazZakladke(z.dataset.cel);
    history.replaceState(null, "", "#" + z.dataset.cel);
  });
});

// Jeśli w adresie jest np. #kontakt, od razu otwórz tę zakładkę
const zAdresu = location.hash.slice(1);
pokazZakladke(document.getElementById(zAdresu) ? zAdresu : "o-mnie");

// ===== 2. Efekt pisania pod imieniem =====
const teksty = ["Twórca stron internetowych", "Vibe coder", "Zawsze chętny do nauki"];
const pole = document.getElementById("pisanie");
let ktoryTekst = 0;
let ileLiter = 0;
let kasowanie = false;

function pisz() {
  const tekst = teksty[ktoryTekst];
  ileLiter += kasowanie ? -1 : 1;
  pole.textContent = tekst.slice(0, ileLiter);

  let czekaj = kasowanie ? 40 : 90;
  if (!kasowanie && ileLiter === tekst.length) {
    kasowanie = true;
    czekaj = 1800; // chwila przerwy po napisaniu całości
  } else if (kasowanie && ileLiter === 0) {
    kasowanie = false;
    ktoryTekst = (ktoryTekst + 1) % teksty.length;
    czekaj = 400;
  }
  setTimeout(pisz, czekaj);
}
pisz();

// ===== 3. Liczniki, które "nabijają" liczby =====
function uruchomLiczniki() {
  document.querySelectorAll(".liczba").forEach((el) => {
    const cel = Number(el.dataset.do);
    let teraz = 0;
    const krok = Math.max(1, Math.ceil(cel / 40));
    const odliczanie = setInterval(() => {
      teraz = Math.min(cel, teraz + krok);
      el.textContent = teraz;
      if (teraz === cel) clearInterval(odliczanie);
    }, 30);
  });
}

// ===== 4. Obracanie wizytówki =====
const karta = document.querySelector(".karta");
karta.addEventListener("click", () => karta.classList.toggle("obrocona"));
karta.addEventListener("keydown", (e) => {
  if (e.key === "Enter" || e.key === " ") {
    e.preventDefault();
    karta.classList.toggle("obrocona");
  }
});
