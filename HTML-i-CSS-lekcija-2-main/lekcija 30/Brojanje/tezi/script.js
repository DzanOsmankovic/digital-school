const ispis = document.getElementById('ispis');

//Parni brojevi

ispis.innerHTML += "<div class='naslov'>Parni brojevi (1 do 20):</div>";
for (let i = 1; i <= 20; i++) {
    if (i % 2 === 0) {
        ispis.innerHTML += i + "<br>";
    }
}

ispis.innerHTML += "<hr>";

//Najveci broj u nizu
ispis.innerHTML += "<div class='naslov'>Najveci broj u nizu:</div>";

const niz = [4, 17, 9, 23, 8, 15];
let najveci = niz[0];

for (let i = 1; i < niz.length; i++) {
    if (niz[i] > najveci) {
        najveci = niz[i];
    }
}

ispis.innerHTML += najveci;

