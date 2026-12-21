const sati = [];
for (let i = 0; i < 24; i++) {
  sati.push(String(i).padStart(2, "0") + ":00");
}

const liste = document.querySelectorAll(".vrijeme");

const prethodneVrijednosti = ["", "", ""];

liste.forEach((select, index) => {
  sati.forEach(vrijeme => {
    const opcija = document.createElement("option");
    opcija.value = vrijeme;
    opcija.textContent = vrijeme;
    select.appendChild(opcija);
  });

  select.value = sati[index * 3]; 
  prethodneVrijednosti[index] = select.value;

  select.addEventListener("change", () => {
    const novoVrijeme = select.value;

    const sudar = Array.from(liste).some((drugaLista, i) => {
      return i !== index && drugaLista.value === novoVrijeme;
    });

    if (sudar) {
      alert("Sudar vremena! Vrijeme " + novoVrijeme + " je već izabrano u drugoj listi.");

      select.value = prethodneVrijednosti[index];
    } else {
      prethodneVrijednosti[index] = novoVrijeme;
    }
  });
});

