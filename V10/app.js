const express = require("express");
const sequelize = require("./baza");
const makeImenikModel = require("./imenik");

const app = express();
const PORT = 3000; 

app.use(express.urlencoded({ extended: true }));


const Imenik = makeImenikModel(sequelize);


(async () => {
  try {
    await sequelize.authenticate();
    console.log("Uspješno spojeni na bazu!");

    await Imenik.sync({ force: true });
    console.log("Imenik tabela je spremna.");
  } catch (err) {
    console.error("Greška pri spajanju/sync:", err);
  }
})();

// 1) GET /imenik - prikaz HTML tabele (umjesto SELECT)
app.get("/imenik", async (req, res) => {
  try {
    const rows = await Imenik.findAll(); 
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

    rows.forEach((row) => {
      // row je Sequelize instanca, ali možeš čitati polja direktno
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
  } catch (err) {
    console.error("Greška:", err);
    res.status(500).send("Greška u bazi podataka.");
  }
});

// 2) GET /unos - forma (isto kao kod tebe)
app.get("/unos", (req, res) => {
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
          <label>Broj telefona (npr. 061/123-456):</label><br>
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

// 3) POST /unos - upis (umjesto INSERT)
app.post("/unos", async (req, res) => {
  try {
    const ime = req.body.ime;
    const adresa = req.body.adresa;
    const telefon = req.body.telefon;

    await Imenik.create({
      ime_i_prezime: ime,
      adresa: adresa,
      broj_telefona: telefon,
    }); // :contentReference[oaicite:10]{index=10}

    res.redirect("/imenik");
  } catch (err) {
    // Ako ne prođe validacija telefona, Sequelize baci grešku sa porukom
    console.error("Greška pri upisu:", err);

    // jednostavna poruka korisniku
    res.status(400).send(
      "Greška pri upisu. Provjeri format broja telefona (npr. 061/123-456)."
    );
  }
});

app.listen(PORT, () => {
  console.log(`Server sluša na http://localhost:${PORT}`);
});
