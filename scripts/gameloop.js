var background = new Image();
background.src = "sprites/fundoCapi.png"

function RedesenharCanvas () {
  contexto.clearRect(0, 0, canvas.width*3, canvas.height*3);
  contexto.drawImage(background,0,0,canvas.width, canvas.height);
  zone = reloadZone();
  if (agua_state === true && tanque > 0) tanque -= 0.1;
  
  AtualizarPosicaoDocapibaro();

  DesenharAssets();
  DesenharCapibaro();
  DesenharCirculos();
  ColisoesFogo();
  DesenharAgua();
  atualiza_pontos();
}