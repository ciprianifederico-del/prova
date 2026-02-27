const studenti = [
    { nome: "Marco", voto: 28, eta: 22, sesso: 'm' },
    { nome: "Giulia", voto: 22, eta: 21, sesso: 'f' },
    { nome: "Alessandro", voto: 30, eta: 23, sesso: 'm' },
    { nome: "Sofia", voto: 24, eta: 19, sesso: 'f' },
    { nome: "Matteo", voto: 26, eta: 24, sesso: 'm' },
    { nome: "Elisa", voto: 29, eta: 20, sesso: 'f' },
    { nome: "Francesco", voto: 21, eta: 22, sesso: 'm' },
    { nome: "Chiara", voto: 25, eta: 21, sesso: 'f' },
    { nome: "Federico", voto: 19, eta: 20, sesso: 'm' },
    { nome: "Martina", voto: 20, eta: 22, sesso: 'f' },
    { nome: "Luca", voto: 27, eta: 23, sesso: 'm' },
    { nome: "Anna", voto: 23, eta: 19, sesso: 'f' },
    { nome: "Giorgio", voto: 30, eta: 24, sesso: 'm' },
    { nome: "Valentina", voto: 28, eta: 21, sesso: 'f' },
    { nome: "Riccardo", voto: 17, eta: 20, sesso: 'm' },
    { nome: "Ilaria", voto: 26, eta: 23, sesso: 'f' },
    { nome: "Emanuele", voto: 18, eta: 22, sesso: 'm' },
    { nome: "Serena", voto: 22, eta: 21, sesso: 'f' },
    { nome: "Andrea", voto: 25, eta: 24, sesso: 'm' },
    { nome: "Laura", voto: 18, eta: 20, sesso: 'f' },
];

const container = document.querySelector(".container")
const maschiBtn = document.getElementById("maschiBtn")
const femminaBtn = document.getElementById("femmineBtn")
const titolo = document.getElementById("titolo")


function stampaDiv(studente) {
    const div = document.createElement("div")
        div.innerHTML= 
        `<div class="card" style="width: 18rem;">
        <img src="${studente.sesso === "m" ? "male" : "female"}.png" class="card-img-top" alt="...">
            <div class="card-body">
                <h5 class="card-title">${studente.nome}</h5>
                <p class="card-text">voto : ${studente.voto} <br> eta : ${studente.eta}</p>
            </div>
        </div>`
        container.appendChild(div)
}
function stampa(f) {
    container.innerHTML = ""
    for(let i = 0 ; i<studenti.length; i++) {
        const studente = studenti[i]
        console.log(studente)
        if (f(studente)) {
            stampaDiv(studente)
        }     
    }
}


stampa(() => true)


maschiBtn.addEventListener("click", function (){
    stampa((s) => s.sesso == "m");
})

femminaBtn.addEventListener("click", function (){
    stampa((s) => s.sesso == "f");
})
titolo.addEventListener("click" , function() {
    stampa(() => true)
})