let odgovor = prompt("Kako se zoves?", "Imenom i prezimenom(default)"); 
let tekst = prompt("Unesi proizvoljan tekst"); 
if (odgovor!=null && odgovor!="" && tekst!=null && tekst!="") 
{ 
let r=confirm("Pritisnite OK da prikazete ime u alertboxu a Cancel za prikaz direktno na stranici"); 
if (r==true)  // ili if(r) 
alert(odgovor); 
else 
document.write(odgovor); 

let tekst1=tekst.split("").reverse().join("");
let t=confirm("Pritisnite OK da prikazete ime u alertboxu");
if(t)
alert(tekst1);
} 