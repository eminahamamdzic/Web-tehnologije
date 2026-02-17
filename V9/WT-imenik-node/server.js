const express = require('express');
const mysql = require('mysql');

const app = express();
const PORT = 5000;

// Omogućava čitanje podataka iz HTML forme (POST)
app.use(express.urlencoded({ extended: true }));

// 1. Konekcija na bazu 'imenik'
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',      // promijeni ako koristiš drugi user
  password: '',      // ako imaš lozinku, upiši ovdje
  database: 'imenik' // baza koju si napravila u phpMyAdmin-u
});

// Povezivanje na bazu
db.connect((err) => {
  if (err) {
    console.error('Greška pri spajanju na bazu:', err);
  } else {
    console.log('Uspješno spojeni na bazu imenik!');
  }
});

// 2. Ruta koja prikazuje tabelu imenika
app.get('/imenik', (req, res) => {
  const sql = 'SELECT ime_i_prezime, adresa, broj_telefona FROM imenik';

  db.query(sql, (err, rows) => {
    if (err) {
      console.error('Greška u upitu:', err);
      return res.status(500).send('Greška u bazi podataka.');
    }

    let html = `
      <!DOCTYPE html>
      <html lang="bs">
      <head>
        <meta charset="UTF-8">
        <title>Imenik</title>
      </head>
      <body>
        <h1>Imenik</h1>
        <a href="/unos">Dodaj novi kontakt</a>
        <br><br>
        <table border="1" cellpadding="5" cellspacing="0">
          <tr>
            <th>Ime i prezime</th>
            <th>Adresa</th>
            <th>Broj telefona</th>
          </tr>
    `;

    rows.forEach(row => {
      html += `
        <tr>
          <td>${row.ime_i_prezime}</td>
          <td>${row.adresa}</td>
          <td>${row.broj_telefona}</td>
        </tr>
      `;
    });

    html += `
        </table>
      </body>
      </html>
    `;

    res.send(html);
  });
});

// 3. Forma za unos novog kontakta
app.get('/unos', (req, res) => {
  const html = `
    <!DOCTYPE html>
    <html lang="bs">
    <head>
      <meta charset="UTF-8">
      <title>Unos u imenik</title>
    </head>
    <body>
      <h1>Unos novog kontakta u imenik</h1>
      <form method="POST" action="/unos">
        <div>
          <label>Ime i prezime:</label><br>
          <input type="text" name="ime" required>
        </div>
        <br>
        <div>
          <label>Adresa:</label><br>
          <input type="text" name="adresa" required>
        </div>
        <br>
        <div>
          <label>Broj telefona:</label><br>
          <input type="text" name="telefon" required>
        </div>
        <br>
        <button type="submit">Sačuvaj</button>
      </form>

      <br>
      <a href="/imenik">Nazad na listu imenika</a>
    </body>
    </html>
  `;
  res.send(html);
});

// 4. Obrada forme - upis u bazu
app.post('/unos', (req, res) => {
  const ime = req.body.ime;
  const adresa = req.body.adresa;
  const telefon = req.body.telefon;

  const sql = 'INSERT INTO imenik (ime_i_prezime, adresa, broj_telefona) VALUES (?, ?, ?)';
  db.query(sql, [ime, adresa, telefon], (err, result) => {
    if (err) {
      console.error('Greška pri upisu u bazu:', err);
      return res.status(500).send('Greška pri upisu u bazu.');
    }

    console.log('Uspješno dodan red, ID:', result.insertId);
    res.redirect('/imenik');
  });
});

// 5. Pokretanje servera
app.listen(PORT, () => {
  console.log(`Server sluša na http://localhost:${PORT}`);
});
