const express = require("express");
const session = require("express-session");

const app = express();

// Middleware
app.use(express.json());
app.use(session({ 
    secret: 'neka tajna sifra', 
    resave: true, 
    saveUninitialized: true 
}));
app.use(express.static(__dirname + "/public"));

// GET ruta - po otvaranju stranice
app.get('/', function(req, res) {
    res.sendFile(__dirname + "/public/pogodiBroj.html");
});

// POST ruta - obrada pokušaja
app.post('/', function(req, res) {
    let broj, broj_pokusaja, poruka = "";

    // Ako postoji broj u sesiji, uzmi ga
    if(req.session.broj != null) {
        broj = req.session.broj;
        broj_pokusaja = req.session.broj_pokusaja;
    } 
    // Ako nema broja u sesiji, inicijalizuj novu igru
    else {
        broj = Math.floor((Math.random() * 100) + 1);
        broj_pokusaja = 10;
        req.session.broj = broj;
        req.session.broj_pokusaja = broj_pokusaja;
        poruka = "Pogodite broj!";
        return res.json({ pokusaj: { broj_pokusaja: broj_pokusaja, poruka: poruka } });
    }

    // Ako imamo pokušaje i poruka još nije postavljena (nije prvi put)
    if(broj_pokusaja > 0 && poruka.length == 0) {
        broj_pokusaja--;
        req.session.broj_pokusaja = broj_pokusaja;

        if(req.body['pokusaj'] == broj) {
            poruka = "Pogodili ste broj!";
        } else if(req.body['pokusaj'] > broj) {
            poruka = "Broj je manji!";
        } else if(req.body['pokusaj'] < broj) {
            poruka = "Broj je veći!";
        }
    } 
    // Ako nema više pokušaja
    else {
        poruka = "Game over!";
        req.session.broj = null; // reset igre
    }

    res.json({ pokusaj: { broj_pokusaja: broj_pokusaja, poruka: poruka } });
});

// Pokretanje servera
app.listen(3000);
