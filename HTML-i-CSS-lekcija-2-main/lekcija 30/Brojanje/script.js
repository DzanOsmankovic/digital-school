const ispis = document.getElementById('ispis');

//  Brojanje 
for (let i = 1; i <= 10; i++) {
    ispis.innerHTML += i + "<br>";
}

ispis.innerHTML += "<hr>";

// zbir
let suma = 0;
for (let i = 1; i <= 100; i++) {
    suma += i;
}
ispis.innerHTML += "Zbir od 1 do 100 je: " + suma + "<br><hr>";

//  Odbrojavanje 
for (let i = 10; i >= 1; i--) {
    ispis.innerHTML += i + "<br>";
}
ispis.innerHTML += "<span class='kreni'>Kreni!</span>";
