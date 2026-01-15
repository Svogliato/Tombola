const numeroCorrenteElem = document.getElementById('numero-corrente');
const btnEstrai = document.getElementById('btn-estrai');
const btnReset = document.getElementById('btn-reset');
const tabelloneElem = document.getElementById('tabellone');

let numeriEstratti = [];

function creaTabellone() {
    tabelloneElem.innerHTML = '';
    for (let i = 1; i <= 90; i++) {
        const cella = document.createElement('div');
        cella.classList.add('cella-numero');
        cella.id = `num-${i}`;
        cella.textContent = i;
        tabelloneElem.appendChild(cella);
    }
}

function estraiNumero() {
    if (numeriEstratti.length >= 90) {
        alert("Tutti i numeri sono stati estratti!");
        return;
    }

    let numero;
    do {
        numero = Math.floor(Math.random() * 90) + 1;
    } while (numeriEstratti.includes(numero));

    numeriEstratti.push(numero);
    
    numeroCorrenteElem.textContent = numero;
    
    const cella = document.getElementById(`num-${numero}`);
    if (cella) {
        cella.classList.add('estratto');
    }
}

function resetPartita() {
    numeriEstratti = [];
    numeroCorrenteElem.textContent = "?";
    const celle = document.querySelectorAll('.cella-numero');
    celle.forEach(cella => cella.classList.remove('estratto'));
}

btnEstrai.addEventListener('click', estraiNumero);
btnReset.addEventListener('click', resetPartita);

const audioNatale = document.getElementById('audio-natale');
const btnMusica = document.getElementById('btn-musica');

audioNatale.volume = 1.0; 

btnMusica.addEventListener('click', function() {
    if (audioNatale.paused) {
        audioNatale.play();
        btnMusica.textContent = "❚❚ Pausa"; 
        btnMusica.style.backgroundColor = "#ffcccb"; 
    } else {
            audioNatale.pause();
        btnMusica.textContent = "🎵 Play";
        btnMusica.style.backgroundColor = "#FFD700"; 
    }
});
creaTabellone();