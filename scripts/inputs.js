
var apertandoCima = false;
var apertandoBaixo = false;
var apertandoEsquerda = false;
var apertandoDireita = false;
var agua_state = false;
var reload = false;


function ApertarTecla(evento) {
  if (evento.key === "ArrowUp" || evento.key === "w") apertandoCima = true;
  if (evento.key === "ArrowDown" || evento.key === "s") apertandoBaixo = true;
  if (evento.key === "ArrowLeft" || evento.key === "a") apertandoEsquerda = true;
  if (evento.key === "ArrowRight" || evento.key === "d") apertandoDireita = true;
  if (evento.key === " ") agua_state = true;
  if (evento.key === "r") reload = true;
}

function SoltarTecla(evento) {
  if (evento.key === "ArrowUp" || evento.key === "w") apertandoCima = false;
  if (evento.key === "ArrowDown" || evento.key === "s") apertandoBaixo = false;
  if (evento.key === "ArrowLeft" || evento.key === "a") apertandoEsquerda = false;
  if (evento.key === "ArrowRight" || evento.key === "d") apertandoDireita = false;
  if (evento.key === " ") agua_state = false;
  if (evento.key === "r") reload = false;
}

document.addEventListener("keydown", ApertarTecla);
document.addEventListener("keyup", SoltarTecla);


function AtualizarPosicaoDocapibaro () {
  if (apertandoCima && capibaro.y > 60) capibaro.y -= 5;
  if (apertandoBaixo && capibaro.y + capibaro.altura < canvas.height -105) capibaro.y += 5;
  if (apertandoEsquerda && capibaro.x > 45) capibaro.x -= 5;
  if (apertandoDireita && capibaro.x + capibaro.comprimento < canvas.width -45) capibaro.x += 5;
  if (reload && zone) tanque = 10;
}