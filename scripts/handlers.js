var placar = document.getElementById("placar");
var cronometro = document.getElementById("cronometro");
var capibaro = {x: canvas.width/2, y: canvas.height/2, comprimento:96, altura:96};
var agua = {x: capibaro.x, y: capibaro.y, comprimento:50, altura:50};
var hidrante = {x: canvas.width - 200, y: 140, comprimento:90, altura:90};
var fogoArray = [];

var pontos = 0;
function atualiza_pontos(){
  document.getElementById('pontos').textContent = pontos;
}

function SortearNumeroEntre(min, max) {
  return Math.floor(Math.random() * (max - min + 1)) + min;
}



function DesenharCirculos () {
  for (var i = 0; i < fogoArray.length; i++) {
    var temp_fogo = fogoArray[i];

    
    anima_capy(conta_fogo, fogo1, fogo2, temp_fogo);
  }
}

function GerarNovoCirculo () {
  if (fogoArray.length < 15){
    let tamanho = SortearNumeroEntre(90, 120);
    var novoFogo = {
    x: SortearNumeroEntre(30, canvas.width - 45),
    y: SortearNumeroEntre(50, canvas.height -120),
    altura: tamanho,
    comprimento: tamanho,
      };
  fogoArray.push(novoFogo);
}}

function temporizador() {
  if (tempoRestante === 0){
   shutdown();
  }
  else{
    tempoRestante --;
  }
  document.getElementById('tempoRestante').textContent = tempoRestante;
}



const tempo_total = 60;
var tempoRestante = tempo_total;

var timerDeRedesenhar;
var timer;
var timerDeGerarFogo;