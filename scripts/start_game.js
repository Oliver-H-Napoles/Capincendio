var canvas = document.getElementById("canvas-do-jogo");
var contexto = canvas.getContext("2d");
var telaInstrucoes = new Image();
telaInstrucoes.src = "sprites/telaInstrucoes.png";

function shutdown(){
  contexto.clearRect(0, 0, canvas.width*3, canvas.height*3);
  clearInterval(timer);
  clearInterval(timerDeRedesenhar);
  clearInterval(timerDeGerarFogo);
  fogoArray = [];
  tempoRestante = tempo_total;
  if (pontos > highscore) highscore = pontos;
  pontos = 0;
  capysong.pause();
  startModal.style.display = "block";
  document.getElementById('highscore').textContent = highscore;
}

const startButton = document.getElementById("playButton");
const howToButton = document.getElementById("howToButton");
const menuButton = document.getElementById("menu");
const startModal = document.getElementById("startModal");
const comoJogarModal = document.getElementById("comoJogarModal");
const capysong = document.getElementById("song");

startButton.addEventListener("click", start);
howToButton.addEventListener("click", hoToPlay);
menuButton.addEventListener("click", menu);

var highscore = 0;
var tanque;

function start() {
  tanque = 10.0;
  startModal.style.display = "none";
  capysong.volume = 0.05;
  capysong.load();
  capysong.play();
  timerDeRedesenhar = setInterval(RedesenharCanvas, 30);
  timer = setInterval(temporizador, 1000);
  timerDeGerarFogo = setInterval(GerarNovoCirculo, 500);
}

function menu() {
  comoJogarModal.style.display = "none";
  startModal.style.display = "block";
  contexto.clearRect(0, 0, canvas.width, canvas.height);

}

function hoToPlay() {
  startModal.style.display = "none";
  comoJogarModal.style.display = "block";
  contexto.drawImage(telaInstrucoes,0,0,canvas.width, canvas.height);
}