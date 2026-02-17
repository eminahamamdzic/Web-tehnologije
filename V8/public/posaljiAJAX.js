let porukaElement, brojPokusajaElement;
let pokusaj;

window.onload = function() {
    porukaElement = document.getElementById("poruka");
    brojPokusajaElement = document.getElementById("brojPokusaja");
    pokusaj = document.getElementById("pokusaj");

    // Prvi poziv da inicijalizuje igru
    pokusajAjax(null, ispisi);

    // Dugme Pošalji
    document.getElementById("posalji").addEventListener("click", function() {
        pokusajAjax(pokusaj.value, ispisi);
    });
};

// Funkcija za ažuriranje DOM-a
function ispisi(poruka, brojPokusaja) {
    porukaElement.innerHTML = poruka;
    brojPokusajaElement.innerHTML = brojPokusaja;
}

// Ajax funkcija
function pokusajAjax(pokusaj, fnCallback) {
    let ajax = new XMLHttpRequest();

    ajax.onreadystatechange = function() {
        if (ajax.readyState == 4 && ajax.status == 200) {
            var jsonRez = JSON.parse(ajax.responseText);
            fnCallback(jsonRez.pokusaj.poruka, jsonRez.pokusaj.broj_pokusaja);
        } else if (ajax.readyState == 4) {
            fnCallback(ajax.statusText, null);
        }
    };

    ajax.open("POST", "http://localhost:3000", true);
    ajax.setRequestHeader("Content-Type", "application/json");
    ajax.send(JSON.stringify({ pokusaj: pokusaj }));
}
