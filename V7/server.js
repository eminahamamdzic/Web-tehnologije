const express = require('express');
const bodyParser = require('body-parser');
const fs = require('fs');
const path = require('path');
const app = express();

app.use(bodyParser.urlencoded({ extended: true }));
app.use(bodyParser.json());

app.get('/unos', function(req, res){
    res.sendFile(path.join(__dirname, 'forma.html'));//direktna putanja

});


app.post('/', function(req, res){

    let tijelo=req.body;
    let novaLinija= tijelo['ime']+","
                   +tijelo['prezime']+","
                   +tijelo['adresa']+","
                   +tijelo['broj_telefona'];
    fs.appendFile('imenik.txt', novaLinija+"\r\n", function(err){  //dodaje tekst na kraj postojeće datoteke.
        if(err) throw err;

        fs.readFile('imenik.txt','utf8', function(err, data){
            if(err) throw err;

             let sveLinije = data.trim().split("\n");

            let redovi = sveLinije.map(linija => {
                let dijelovi = linija.split(",");
                return `
                    <tr>
                        <td>${dijelovi[0]}</td>
                        <td>${dijelovi[1]}</td>
                        <td>${dijelovi[2]}</td>
                        <td>${dijelovi[3]}</td>
                    </tr>`;
            }).join("");

            let html = `
                <html>
                <body>
                    <h2>Svi zapisi iz imenika</h2>
                    <table border="1" cellspacing="0" cellpadding="6">
                        <tr>
                            <th>Ime</th>
                            <th>Prezime</th>
                            <th>Adresa</th>
                            <th>Broj telefona</th>
                        </tr>
                        ${redovi}
                    </table>
                </body>
                </html>
            `;

            res.send(html);

        });
 
       
    });


});
app.listen(8085);