const btnNon = document.getElementById("btnNon");
const btnOui = document.getElementById("btnOui");

// Bouton Non : message
btnNon.addEventListener("click", () => {
    alert("NON C'EST PAS DRÔLE !");
});

// Bouton Oui : fuit la souris
btnOui.addEventListener("mouseover", () => {
    const maxX = window.innerWidth - btnOui.offsetWidth;
    const maxY = window.innerHeight - btnOui.offsetHeight;

    const newX = Math.random() * maxX;
    const newY = Math.random() * maxY;

    btnOui.style.left = newX + "px";
    btnOui.style.top = newY + "px";
});
