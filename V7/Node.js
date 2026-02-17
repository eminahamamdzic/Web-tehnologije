const express = require('express');
const fs = require('fs');
const path = require('path');

const app = express();
app.use(express.json()); 

function citanjeCSV(){
 const podaci= fs.readFileSync(path.join(__dirname, 'zadaci.csv'),'utf8');
 const lines= podaci.trim().split('\n');
 const niz=[];

 for (let i=0; i<lines.length; i++){
      const [id, naziv, opis] = lines[i].split(','); 
      niz.push({ id, naziv, opis }); 

 }
 return niz;

}

app.get('/zadaci', function(req,res){
    //res.sendFile(path.join(__dirname, 'zadaci.csv')); da je bilo da csv podaci
    const zadaci=citanjeCSV();
    res.json(zadaci);

});

app.post('/zadatak', function(req,res){
    const {id, naziv, opis}=req.body;
      if(!id || !naziv  || !opis) return res.json({status:"obavezni su podaci"});


      //jedinstvenost id

      const zadaci=citanjeCSV();
      const jedinstveniID=zadaci.find(zadaci => zadaci.id === String(id));

      if(jedinstveniID) return res.json({status: "Id vec postoji!"});

      const newLine = `\n${id},${naziv},${opis}`;
      fs.appendFileSync(path.join(__dirname, 'zadaci.csv'), newLine);

      res.json({ status: "Zadatak je uspjesno dodan!" });


});
app.listen(8080);