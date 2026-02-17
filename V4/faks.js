

function toggle(id) {
  const podstablo = document.getElementById(id);
  const znak = document.getElementById("znak-" + id);

  if (podstablo.style.display === "none" || podstablo.style.display === "") {
            podstablo.style.display = "block";
            znak.textContent = "-";
      } else {
            podstablo.style.display = "none";
            znak.textContent = "+";
    }
    
}