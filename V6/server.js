const http = require('http');
const fs = require('fs');

http.createServer((req, res) => {
    if (req.method === 'GET') {

        fs.readFile('imenik.txt', 'utf-8', (err, data) => {
            if (err) {
                res.writeHead(500, { "Content-Type": "application/json" });
                res.end(JSON.stringify({ greska: "Greška pri čitanju datoteke" }));
                return;
            }

            let linije = data.split('\n').filter(l => l.trim() !== '');

            let rezultat = linije.map(linija => {
                let dijelovi = linija.split(',');

                return {
                    ime: dijelovi[0],
                    prezime: dijelovi[1],
                    adresa: dijelovi[2],
                    broj_telefona: dijelovi[3]
                };
            });

            res.writeHead(200, { "Content-Type": "application/json" });
            res.end(JSON.stringify(rezultat));
        });

    } else {
        res.writeHead(405, { "Content-Type": "application/json" });
        res.end(JSON.stringify({ poruka: "Samo GET zahtjev je podržan." }));
    }

}).listen(8080, () => {
    console.log("Server radi na http://localhost:8080");
});
