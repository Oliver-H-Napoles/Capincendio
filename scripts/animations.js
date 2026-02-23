//sprites
var CapibaroEsquerda = new Image();
CapibaroEsquerda.src = "sprites/capiBombeiroESQUERDA.png"
var CapibaroDireita = new Image();
CapibaroDireita.src = "sprites/capiBombeiroDIREITA.png"
var andando1 = new Image();
andando1.src = "sprites/capiBombeiroDIREITAAndando1.png"
var andando2 = new Image();
andando2.src = "sprites/capiBombeiroDIREITAAndando2.png"
var andando3 = new Image();
andando3.src = "sprites/capiBombeiroESQUERDAAndando1.png"
var andando4 = new Image();
andando4.src = "sprites/capiBombeiroESQUERDAAndando2.png"

var fogo1 = new Image();
fogo1.src = "sprites/fogo1.png"
var fogo2 = new Image();
fogo2.src = "sprites/fogo2.png"
var AguaDireita1 = new Image();
AguaDireita1.src = "sprites/aguaCapiDireita1.png"
var AguaDireita2 = new Image();
AguaDireita2.src = "sprites/aguaCapiDireita2.png"
var AguaEsquerda1 = new Image();
AguaEsquerda1.src = "sprites/aguaCapiEsquerda1.png"
var AguaEsquerda2 = new Image();
AguaEsquerda2.src = "sprites/aguaCapiEsquerda2.png"


var conta_gotas = { valor: 1};
var conta_passos = { valor: 1};
var conta_fogo = { valor: 1};

var facing_left = 0;


function anima_capy(contador, frame1, frame2, objeto) {
  if ([1, 2, 3].includes(contador.valor)){
    contexto.drawImage(frame1, objeto.x, objeto.y, objeto.comprimento, objeto.altura);
  }
  else if ([4, 5, 6].includes(contador.valor)) {
    contexto.drawImage(frame2, objeto.x, objeto.y, objeto.comprimento, objeto.altura);
  }
  else {
    contador.valor = 0;
    contexto.drawImage(frame1, objeto.x, objeto.y, objeto.comprimento, objeto.altura);
  }
    contador.valor ++;
}


function DesenharCapibaro() {
  let is_walking = apertandoCima || apertandoBaixo || apertandoEsquerda || apertandoDireita;

  if (is_walking) { 
    if (apertandoEsquerda){
      anima_capy(conta_passos, andando3, andando4, capibaro);
      facing_left = 1;
    }
    else {
      anima_capy(conta_passos, andando1, andando2, capibaro);
      facing_left = 0;
    }
  }
  else {
    if (facing_left === 1) contexto.drawImage(CapibaroEsquerda, capibaro.x, capibaro.y, capibaro.comprimento, capibaro.altura);
    else contexto.drawImage(CapibaroDireita, capibaro.x, capibaro.y, capibaro.comprimento, capibaro.altura);
  }
  
}

function DesenharAgua() {
  if (agua_state === true && tanque > 0){
    agua.y = capibaro.y + 45;
  if (facing_left === 1) {
    agua.x = capibaro.x - 50;
    anima_capy(conta_gotas, AguaEsquerda1, AguaEsquerda2, agua);
  }
  else {
    agua.x = capibaro.x + capibaro.comprimento;
    anima_capy(conta_gotas, AguaDireita1, AguaDireita2, agua);
  }
}
}