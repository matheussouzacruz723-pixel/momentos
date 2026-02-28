// Entrada dramática
function entrar(){
    document.querySelector(".intro").style.display = "none";
    window.scrollTo({top:0, behavior:"smooth"});
}

// Desbloquear texto final
function desbloquearTexto(){
    const txt = document.getElementById("textoFinal");
    txt.style.display = "block";
    txt.scrollIntoView({behavior:"smooth"});
}

// Contador de dias
const contadorEl = document.getElementById("contadorDias");
const inicio = new Date("2024-10-24");
const fim = new Date("2026-02-28");
let atual = new Date(inicio);

function atualizarContador(){
    if(atual > fim) return;
    const diffTime = fim - atual;
    const diffDays = Math.floor(diffTime / (1000*60*60*24));
    contadorEl.innerText = `Dias juntos: ${Math.floor((atual - inicio)/(1000*60*60*24)) +1}`;
    atual.setDate(atual.getDate()+1);
}
setInterval(atualizarContador, 50);

// Flocos de neve
const canvas = document.getElementById("flocos");
const ctx = canvas.getContext("2d");
canvas.width = window.innerWidth;
canvas.height = window.innerHeight;

let flocos = [];
for(let i=0;i<100;i++){
    flocos.push({
        x: Math.random()*canvas.width,
        y: Math.random()*canvas.height,
        r: Math.random()*4+1,
        d: Math.random()*1
    });
}

function desenharFlocos(){
    ctx.clearRect(0,0,canvas.width,canvas.height);
    ctx.fillStyle = "white";
    ctx.beginPath();
    for(let i=0;i<flocos.length;i++){
        let f = flocos[i];
        ctx.moveTo(f.x,f.y);
        ctx.arc(f.x,f.y,f.r,0,Math.PI*2,true);
    }
    ctx.fill();
    moverFlocos();
}

function moverFlocos(){
    for(let i=0;i<flocos.length;i++){
        let f = flocos[i];
        f.y += Math.pow(f.d,2)+1;
        if(f.y > canvas.height){
            f.y = -5;
            f.x = Math.random()*canvas.width;
        }
    }
}

setInterval(desenharFlocos,30);
window.addEventListener("resize",()=>{
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
});