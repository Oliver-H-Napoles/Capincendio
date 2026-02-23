function ColisoesFogo () {
  let offset_x = 20;
  let offset_y = 20;
  for (var i = fogoArray.length-1; i >= 0; i--) {
    var bolas = fogoArray[i];
    var distanciaX = Math.abs((agua.x + agua.comprimento / 2) - bolas.x - offset_x);
    var distanciaY = Math.abs((agua.y + agua.altura / 2) - bolas.y - offset_y);
    var distancia = Math.sqrt(distanciaX * distanciaX + distanciaY * distanciaY);
    // Checa colisão entre capibaro e a bolinha
    if (distancia < bolas.comprimento/2 + Math.max(agua.comprimento, agua.altura) / 3 && agua_state && tanque > 0) {
      fogoArray.splice(i,1);
      pontos ++;
    }
  }
}

var zone;

function reloadZone(){
    let offset_x = 20;
    let offset_y = 15;
    var distanciaX = Math.abs((capibaro.x + capibaro.comprimento / 2) - hidrante.x - offset_x);
    var distanciaY = Math.abs((capibaro.y + capibaro.altura / 2) - hidrante.y - offset_y);
    var distancia = Math.sqrt(distanciaX * distanciaX + distanciaY * distanciaY);
    // Checa colisão entre capibaro e a bolinha
    if (distancia < 60) {
      return true;
    }
    else return false;
}   